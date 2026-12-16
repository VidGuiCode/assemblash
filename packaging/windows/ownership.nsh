; The test build redirects each optional integration to its private profile.
; A production build contains no environment override for these locations.
!define Registration "Software\Microsoft\Windows\CurrentVersion\Uninstall\Assemblash"
!define /math PATH_BYTES ${NSIS_MAX_STRLEN} * 2

!ifdef TEST_PROFILE
  Var testProfile
!endif
Var startLink
Var deskLink
Var existing
Var pathOwned
Var desktopOwned
Var location
Var lock
Var rawPath
Var pathType
Var nextPath
Var hasEntry
Var linkPath
Var linkTarget

!macro refuse reason
  !ifdef TEST_PROFILE
    ${If} $testProfile != ""
    ${AndIf} ${FileExists} "$testProfile\.test-profile"
      WriteINIStr "$testProfile\setup-refusal.ini" "Setup" "Reason" "${reason}"
    ${EndIf}
  !endif
  MessageBox MB_OK|MB_ICONSTOP "$(${reason})" /SD IDOK
  SetErrorLevel 1
  Abort
!macroend

!macro readEntry out key
  !ifdef TEST_PROFILE
    ReadINIStr ${out} "$testProfile\registration.ini" "Installed apps" "${key}"
  !else
    ReadRegStr ${out} HKCU "${Registration}" "${key}"
  !endif
!macroend

!macro writeEntry key value
  !ifdef TEST_PROFILE
    WriteINIStr "$testProfile\registration.ini" "Installed apps" "${key}" '${value}'
  !else
    WriteRegStr HKCU "${Registration}" "${key}" '${value}'
  !endif
!macroend

!macro register desktop path
  !insertmacro writeEntry InstallerId "assemblash-studio-v1"
  !insertmacro writeEntry InstallLocation "$INSTDIR"
  !insertmacro writeEntry DisplayName "Assemblash"
  !insertmacro writeEntry DisplayIcon "$INSTDIR\assemblash-studio.exe"
  !insertmacro writeEntry UninstallString '$\"$INSTDIR\uninstall.exe$\"'
  !insertmacro writeEntry DesktopOwned "${desktop}"
  !insertmacro writeEntry PathOwned "${path}"
!macroend

!macro unregister
  !ifdef TEST_PROFILE
    Delete "$testProfile\registration.ini"
  !else
    ; Only remove values written by this installer. Other tools can store
    ; additional metadata or subkeys under an Installed apps entry.
    DeleteRegValue HKCU "${Registration}" "DisplayName"
    DeleteRegValue HKCU "${Registration}" "DisplayIcon"
    DeleteRegValue HKCU "${Registration}" "UninstallString"
    DeleteRegValue HKCU "${Registration}" "DesktopOwned"
    DeleteRegValue HKCU "${Registration}" "PathOwned"
    DeleteRegValue HKCU "${Registration}" "InstallLocation"
    DeleteRegValue HKCU "${Registration}" "InstallerId"
    ${IfNot} ${Errors}
      ClearErrors
      EnumRegValue $0 HKCU "${Registration}" 0
      ${If} ${Errors}
        ClearErrors
        EnumRegKey $0 HKCU "${Registration}" 0
        ${If} ${Errors}
          ClearErrors
          DeleteRegKey /ifempty HKCU "${Registration}"
        ${EndIf}
      ${EndIf}
    ${EndIf}
  !endif
!macroend

!macro locations
  SetShellVarContext current
  SetRegView 64
  !ifdef TEST_PROFILE
    ReadEnvStr $testProfile "ASSEMBLASH_SETUP_SANDBOX"
    ${If} $testProfile == ""
    ${OrIfNot} ${FileExists} "$testProfile\.test-profile"
      !insertmacro refuse collision
    ${EndIf}
    StrCpy $INSTDIR "$testProfile\Programs\Assemblash"
    StrCpy $startLink "$testProfile\Start\Assemblash.lnk"
    StrCpy $deskLink "$testProfile\Desktop\Assemblash.lnk"
  !else
    ; FOLDERID_UserProgramFiles can point to a redirected Programs directory.
    System::Call 'shell32::SHGetKnownFolderPath(g "{5CD7AEE2-2219-4A67-B85D-6C9CE15660CB}", i 0x4000, p 0, *p .r0) i.r1'
    ${If} $1 != 0
    ${OrIf} $0 P= 0
      !insertmacro refuse blocked
    ${EndIf}
    System::Call 'kernel32::lstrlenW(p r0) i.r2'
    System::Call 'kernel32::lstrcpynW(w .r1, p r0, i 192)'
    System::Call 'ole32::CoTaskMemFree(p r0)'
    ${If} $2 > 190
    ${OrIf} $1 == ""
      !insertmacro refuse blocked
    ${EndIf}
    StrCpy $INSTDIR "$1\Assemblash"
    StrCpy $startLink "$SMPROGRAMS\Assemblash.lnk"
    StrCpy $deskLink "$DESKTOP\Assemblash.lnk"
  !endif
  !insertmacro readEntry $location InstallLocation
  !insertmacro readEntry $pathOwned PathOwned
  !insertmacro readEntry $desktopOwned DesktopOwned
  StrCpy $existing 0
  ${If} ${FileExists} "$INSTDIR\*.*"
    System::Call 'kernel32::GetFileAttributesW(w "$INSTDIR") i.r0'
    IntOp $0 $0 & 0x400
    ${If} $0 != 0
    ${OrIf} ${FileExists} "$INSTDIR\.assemblash-portable"
    ${OrIf} ${FileExists} "$INSTDIR\.setup-transaction\*.*"
      !insertmacro refuse collision
    ${EndIf}
  ${EndIf}
  ${If} $location != ""
    !insertmacro readEntry $0 InstallerId
    ${If} $location != "$INSTDIR"
    ${OrIf} $0 != "assemblash-studio-v1"
      !insertmacro refuse collision
    ${EndIf}
    ClearErrors
    FileOpen $0 "$INSTDIR\.assemblash-setup" r
    FileRead $0 $1
    FileClose $0
    ${If} ${Errors}
    ${OrIf} $1 != "assemblash-studio-v1"
      !insertmacro refuse collision
    ${EndIf}
    StrCpy $existing 1
  ${Else}
    ; An incomplete or unrelated registration is not permission to replace it.
    !ifdef TEST_PROFILE
      ${If} ${FileExists} "$testProfile\registration.ini"
        !insertmacro refuse collision
      ${EndIf}
    !else
      System::Call 'advapi32::RegOpenKeyExW(p 0x80000001, w "${Registration}", i 0, i 0x20119, *p .r1) i.r0'
      ${If} $0 = 0
        System::Call 'advapi32::RegCloseKey(p r1)'
      ${EndIf}
      ; ERROR_FILE_NOT_FOUND is the only safe result for a new installation.
      ${If} $0 != 2
        !insertmacro refuse collision
      ${EndIf}
    !endif
    ; Refuse all files in an unmanaged destination, including hidden files.
    FindFirst $0 $1 "$INSTDIR\*.*"
    ${While} $1 != ""
      ${If} $1 != "."
      ${AndIf} $1 != ".."
        FindClose $0
        !insertmacro refuse collision
      ${EndIf}
      FindNext $0 $1
    ${EndWhile}
    FindClose $0
  ${EndIf}
  ClearErrors
!macroend

; Resolve a shortcut without running it. Never take over another target.
!macro linkReader prefix
Function ${prefix}ReadLink
  StrCpy $linkTarget ""
  !insertmacro ComHlpr_CreateInProcInstance ${CLSID_ShellLink} ${IID_IShellLink} r0 ""
  ${If} $0 P<> 0
    ${IUnknown::QueryInterface} $0 '("${IID_IPersistFile}",.r1)'
    ${If} $1 P<> 0
      ${IPersistFile::Load} $1 '("$linkPath",0).r2'
      ${If} $2 = 0
        ${IShellLink::GetPath} $0 '(.r3,${NSIS_MAX_STRLEN},0,4).r2'
        ${If} $2 = 0
          StrCpy $linkTarget $3
        ${EndIf}
      ${EndIf}
      ${IUnknown::Release} $1 ""
    ${EndIf}
    ${IUnknown::Release} $0 ""
  ${EndIf}
FunctionEnd
!macroend
!insertmacro linkReader ""
!insertmacro linkReader "un."

; Hold the same file that the updater opens. Do not edit a live installation.
!macro exclusive
  ClearErrors
  CreateDirectory "$INSTDIR"
  ${If} ${Errors}
    !insertmacro refuse blocked
  ${EndIf}
  System::Call 'kernel32::CreateDirectoryW(w "$INSTDIR\.setup-transaction", p 0) i.r0'
  ${If} $0 = 0
    !insertmacro refuse blocked
  ${EndIf}
  System::Call 'kernel32::CreateFileW(w "$INSTDIR\assemblash.exe.update.lock", i 0xc0000000, i 0, p 0, i 4, i 0x80, p 0) p.r0'
  StrCpy $lock $0
  ${If} $lock P= -1
    RMDir "$INSTDIR\.setup-transaction"
    !insertmacro refuse blocked
  ${EndIf}
!macroend

!macro release
  System::Call 'kernel32::CloseHandle(p $lock)'
  Delete "$INSTDIR\assemblash.exe.update.lock"
  RMDir "$INSTDIR\.setup-transaction"
!macroend

!macro idle name
  ${If} ${FileExists} "$INSTDIR\${name}.old"
  ${OrIf} ${FileExists} "$INSTDIR\${name}.old.confirmed"
    !insertmacro release
    !insertmacro refuse blocked
  ${EndIf}
  ${If} ${FileExists} "$INSTDIR\${name}"
    System::Call 'kernel32::CreateFileW(w "$INSTDIR\${name}", i 0xc0000000, i 0, p 0, i 3, i 0x80, p 0) p.r0'
    ${If} $0 P= -1
      !insertmacro release
      !insertmacro refuse blocked
    ${EndIf}
    System::Call 'kernel32::CloseHandle(p r0)'
  ${EndIf}
!macroend

; Read the raw user PATH. Do not expand variables or truncate a long value.
; Find an exact path element. Preserve every other element and its case.
!macro pathReader prefix
Function ${prefix}ReadPath
  StrCpy $hasEntry 0
  StrCpy $pathType 2
  !ifdef TEST_PROFILE
    ReadINIStr $rawPath "$testProfile\environment.ini" "Environment" "Path"
  !else
    System::Call 'advapi32::RegGetValueW(p 0x80000001, w "Environment", w "Path", i 0x10000006, *i .r1, w .r2, *i ${PATH_BYTES}) i.r0'
    ${If} $0 = 2
      StrCpy $rawPath ""
    ${ElseIf} $0 != 0
      !insertmacro refuse pathError
    ${Else}
      StrCpy $pathType $1
      StrCpy $rawPath $2
    ${EndIf}
  !endif
  StrLen $0 $rawPath
  StrLen $1 $INSTDIR
  IntOp $2 $0 + 2
  ${If} $2 >= ${NSIS_MAX_STRLEN}
    !insertmacro refuse pathError
  ${EndIf}
  StrCpy $nextPath "$rawPath;$INSTDIR"
  ${If} $rawPath == ""
    StrCpy $nextPath "$INSTDIR"
  ${EndIf}
  StrCpy $2 ";$rawPath;"
  StrCpy $3 0
  IntOp $1 $1 + 2
  ${While} $3 <= $0
    StrCpy $4 $2 $1 $3
    ${If} $4 == ";$INSTDIR;"
      StrCpy $hasEntry 1
      IntOp $4 $3 + $1
      IntOp $4 $4 - 1
      StrCpy $5 $rawPath $3
      StrCpy $6 $rawPath "" $4
      ${If} $4 > $0
      ${AndIf} $3 > 0
        StrCpy $5 $5 -1
      ${EndIf}
      StrCpy $nextPath "$5$6"
      Return
    ${EndIf}
    IntOp $3 $3 + 1
  ${EndWhile}
  ; A long PATH can already include the application. Check the additional
  ; length only when Setup actually needs to append the directory.
  !if "${prefix}" == ""
    IntOp $2 $0 + $1
    ${If} $2 >= ${NSIS_MAX_STRLEN}
      !insertmacro refuse pathError
    ${EndIf}
  !endif
FunctionEnd
!macroend
!insertmacro pathReader ""
!insertmacro pathReader "un."

!macro writePath value
  !ifdef TEST_PROFILE
    WriteINIStr "$testProfile\environment.ini" "Environment" "Path" "${value}"
  !else
    ${If} $pathType == 1
      WriteRegStr HKCU "Environment" "Path" "${value}"
    ${Else}
      WriteRegExpandStr HKCU "Environment" "Path" "${value}"
    ${EndIf}
  !endif
!macroend

; A window that does not answer a broadcast cannot undo a registry write.
!macro notifyEnvironment
  !ifndef TEST_PROFILE
    ${If} $committedEnv == 1
      SendMessage ${HWND_BROADCAST} ${WM_WININICHANGE} 0 "STR:Environment" /TIMEOUT=1500
    ${EndIf}
  !endif
!macroend
