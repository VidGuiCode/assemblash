; Compile a candidate with the Windows packaging script. Both child programs
; use native Windows binaries. The NSIS bootstrap uses the x86 subsystem.
Unicode true
RequestExecutionLevel user
ManifestDPIAware true
SetCompressor /SOLID zlib
SetDatablockOptimize on
SetDateSave off
Name "Assemblash"
BrandingText "Assemblash ${VERSION}"
Caption "Assemblash"
!ifdef TEST_PROFILE
  OutFile "setup-test.exe"
!else
  OutFile "Assemblash-Setup.exe"
!endif

VIProductVersion "${VERSION}.0"
VIAddVersionKey "ProductName" "Assemblash"
VIAddVersionKey "ProductVersion" "${VERSION}"
VIAddVersionKey "InternalName" "assemblash-v${VERSION}-windows-${ARCH}-setup"
!ifdef TEST_PROFILE
  VIAddVersionKey "FileDescription" "Assemblash isolated setup test"
!else
  VIAddVersionKey "FileDescription" "Assemblash Setup"
!endif
VIAddVersionKey "FileVersion" "${VERSION}"
VIAddVersionKey "LegalCopyright" "Copyright 2026 The Assemblash Authors"

!include "MUI2.nsh"
!include "nsDialogs.nsh"
!include "LogicLib.nsh"
!include "WinMessages.nsh"
!include "Win\COM.nsh"
!include "x64.nsh"
!include "WordFunc.nsh"
!include "FileFunc.nsh"

!define MUI_ICON "assemblash.ico"
!define MUI_UNICON "assemblash.ico"
!define MUI_FINISHPAGE_RUN "$INSTDIR\assemblash-studio.exe"
!define MUI_FINISHPAGE_RUN_TEXT "$(open)"
!define MUI_UNCONFIRMPAGE_TEXT_TOP "$(remove)"
Page custom Configure Options
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "French"
!insertmacro MUI_LANGUAGE "German"
!include "messages.nsh"
!include "ownership.nsh"

Var desktopBox
Var pathBox
Var wantDesktop
Var wantPath
Var createdStart
Var createdDesktop
Var writeEnv
Var committedEnv
Var registrationStarted
Var ready

Function .onInit
  !if "${ARCH}" == "aarch64"
    ${IfNot} ${IsNativeARM64}
      !insertmacro refuse wrongArch
    ${EndIf}
  !else if "${ARCH}" == "x86_64"
    ${IfNot} ${IsNativeAMD64}
      !insertmacro refuse wrongArch
    ${EndIf}
  !else
    !error "Unsupported Windows target"
  !endif
  !insertmacro locations
  StrCpy $wantDesktop $desktopOwned
  StrCpy $wantPath $pathOwned
  !ifdef TEST_PROFILE
    ReadEnvStr $0 "ASSEMBLASH_SETUP_OPTIONS"
    ${If} $0 == "all"
    ${OrIf} $0 == "fail-after-registration"
      StrCpy $wantDesktop 1
      StrCpy $wantPath 1
    ${ElseIf} $0 == "cancel"
      SetErrorLevel 2
      Quit
    ${EndIf}
  !endif
FunctionEnd

Function Configure
  nsDialogs::Create 1018
  Pop $0
  ${If} $existing = 1
    !insertmacro MUI_HEADER_TEXT "$(repair)" "$(user)"
    GetDlgItem $1 $HWNDPARENT 1
    SendMessage $1 ${WM_SETTEXT} 0 "STR:$(repairButton)"
  ${Else}
    !insertmacro MUI_HEADER_TEXT "$(title)" "$(user)"
  ${EndIf}
  ${NSD_CreateLabel} 0 0 100% 32u "$(where)"
  Pop $0
  ${NSD_CreateText} 0 37u 100% 14u "$INSTDIR"
  Pop $0
  SendMessage $0 ${EM_SETREADONLY} 1 0
  ${NSD_CreateCheckbox} 0 62u 100% 22u "$(desktop)"
  Pop $desktopBox
  ${NSD_CreateCheckbox} 0 89u 100% 25u "$(path)"
  Pop $pathBox
  ${If} $desktopOwned == "1"
    ${NSD_Check} $desktopBox
    EnableWindow $desktopBox 0
  ${EndIf}
  ${If} $pathOwned == "1"
    ${NSD_Check} $pathBox
    EnableWindow $pathBox 0
  ${EndIf}
  nsDialogs::Show
FunctionEnd

Function Options
  ${NSD_GetState} $desktopBox $wantDesktop
  ${NSD_GetState} $pathBox $wantPath
FunctionEnd

!macro preflightLink path owned
  ${If} ${FileExists} "${path}"
    StrCpy $linkPath "${path}"
    Call ReadLink
    ${If} ${owned} != 1
    ${OrIf} $linkTarget != "$INSTDIR\assemblash-studio.exe"
      !insertmacro refuse collision
    ${EndIf}
  ${EndIf}
!macroend

!macro backup name
  ${If} ${FileExists} "$INSTDIR\${name}"
    ClearErrors
    Rename "$INSTDIR\${name}" "$INSTDIR\.setup-transaction\${name}.old"
    IfErrors failed
  ${EndIf}
!macroend

!macro replace name
  !insertmacro backup "${name}"
  ClearErrors
  Rename "$INSTDIR\.setup-transaction\${name}.new" "$INSTDIR\${name}"
  IfErrors failed
!macroend

!macro restore name
  ${If} ${FileExists} "$INSTDIR\.setup-transaction\${name}.old"
    Delete "$INSTDIR\${name}"
    Rename "$INSTDIR\.setup-transaction\${name}.old" "$INSTDIR\${name}"
  ${ElseIf} $ready == "1"
  ${AndIfNot} ${FileExists} "$INSTDIR\.setup-transaction\${name}.new"
    Delete "$INSTDIR\${name}"
  ${EndIf}
  Delete "$INSTDIR\.setup-transaction\${name}.new"
!macroend

!macro components action
  !insertmacro ${action} "assemblash.exe"
  !insertmacro ${action} "assemblash-studio.exe"
  !insertmacro ${action} ".assemblash-setup"
  !insertmacro ${action} "LICENSE"
  !insertmacro ${action} "NOTICE"
  !insertmacro ${action} "THIRD_PARTY_LICENSES.md"
  !insertmacro ${action} "uninstall.exe"
!macroend

!macro discard name
  Delete "$INSTDIR\.setup-transaction\${name}.old"
!macroend

Section
  ; Repeat ownership checks after the user confirms the destination.
  !insertmacro locations
  !insertmacro preflightLink "$startLink" $existing
  ${If} $wantDesktop = 1
    !insertmacro preflightLink "$deskLink" $desktopOwned
  ${EndIf}
  ${If} $wantPath = 1
    Call ReadPath
    ${If} $hasEntry = 0
      StrCpy $writeEnv 1
    ${EndIf}
  ${EndIf}
  ${If} ${FileExists} "$INSTDIR\assemblash-studio.exe"
    ${GetFileVersion} "$INSTDIR\assemblash-studio.exe" $0
    ${VersionCompare} $0 "${VERSION}.0" $1
    ${If} $1 == 1
      !insertmacro refuse collision
    ${EndIf}
  ${EndIf}

  !insertmacro exclusive
  !insertmacro idle "assemblash.exe"
  !insertmacro idle "assemblash-studio.exe"
  ClearErrors
  SetOutPath "$INSTDIR\.setup-transaction"
  IfErrors failed
  SetOverwrite try
  File /oname=assemblash.exe.new "assemblash.exe"
  File /oname=assemblash-studio.exe.new "assemblash-studio.exe"
  File /oname=.assemblash-setup.new ".assemblash-setup"
  File /oname=LICENSE.new "LICENSE"
  File /oname=NOTICE.new "NOTICE"
  File /oname=THIRD_PARTY_LICENSES.md.new "THIRD_PARTY_LICENSES.md"
  WriteUninstaller "$INSTDIR\.setup-transaction\uninstall.exe.new"
  IfErrors failed
  SetOutPath "$INSTDIR"
  StrCpy $ready 1
  !insertmacro components replace
  !ifdef TEST_PROFILE
    ReadEnvStr $0 "ASSEMBLASH_SETUP_OPTIONS"
    StrCmp $0 "fail-after-replace" failed
  !endif
  ClearErrors
  ${IfNot} ${FileExists} "$startLink"
    CreateShortcut "$startLink" "$INSTDIR\assemblash-studio.exe"
    IfErrors failed
    StrCpy $createdStart 1
  ${EndIf}
  ${If} $wantDesktop = 1
  ${AndIfNot} ${FileExists} "$deskLink"
    CreateShortcut "$deskLink" "$INSTDIR\assemblash-studio.exe"
    IfErrors failed
    StrCpy $createdDesktop 1
  ${EndIf}
  ${If} $writeEnv = 1
    !insertmacro writePath $nextPath
    IfErrors failed
    StrCpy $committedEnv 1
  ${EndIf}
  StrCpy $registrationStarted 1
  ClearErrors
  ${If} $committedEnv == 1
  ${OrIf} $pathOwned == 1
    !insertmacro register "$wantDesktop" "1"
  ${Else}
    !insertmacro register "$wantDesktop" "0"
  ${EndIf}
  IfErrors failed
  !ifdef TEST_PROFILE
    ReadEnvStr $0 "ASSEMBLASH_SETUP_OPTIONS"
    StrCmp $0 "fail-after-registration" failed
  !endif
  !insertmacro components discard
  !insertmacro release
  !insertmacro notifyEnvironment
  Goto complete

failed:
  SetOutPath "$TEMP"
  ${If} $createdStart == 1
    Delete "$startLink"
  ${EndIf}
  ${If} $createdDesktop == 1
    Delete "$deskLink"
  ${EndIf}
  ${If} $committedEnv == 1
    !insertmacro writePath $rawPath
  ${EndIf}
  ${If} $registrationStarted == 1
    ${If} $existing = 0
      !insertmacro unregister
    ${Else}
      !insertmacro register "$desktopOwned" "$pathOwned"
    ${EndIf}
  ${EndIf}
  !insertmacro components restore
  !insertmacro release
  RMDir "$INSTDIR"
  !insertmacro refuse failed
complete:
SectionEnd

Function un.onInit
  !insertmacro locations
  ${If} $existing != 1
    !insertmacro refuse collision
  ${EndIf}
FunctionEnd

!macro removeLink path
  StrCpy $linkPath "${path}"
  Call un.ReadLink
  ${If} $linkTarget == "$INSTDIR\assemblash-studio.exe"
    Delete "${path}"
  ${EndIf}
!macroend

Section "Uninstall"
  !insertmacro locations
  ${If} $existing != 1
    !insertmacro refuse collision
  ${EndIf}
  ${If} $pathOwned == 1
    Call un.ReadPath
  ${EndIf}
  !insertmacro exclusive
  !insertmacro idle "assemblash.exe"
  !insertmacro idle "assemblash-studio.exe"
  !insertmacro components backup
  ClearErrors
  ${If} $pathOwned == 1
  ${AndIf} $hasEntry == 1
    !insertmacro writePath $nextPath
    IfErrors failed
    StrCpy $committedEnv 1
  ${EndIf}
  StrCpy $registrationStarted 1
  !insertmacro unregister
  IfErrors failed
  !insertmacro removeLink "$startLink"
  ${If} $desktopOwned == 1
    !insertmacro removeLink "$deskLink"
  ${EndIf}
  SetOutPath "$TEMP"
  !insertmacro components discard
  !insertmacro release
  RMDir "$INSTDIR"
  !insertmacro notifyEnvironment
  Goto complete
failed:
  ${If} $registrationStarted == 1
    !insertmacro register "$desktopOwned" "$pathOwned"
  ${EndIf}
  ${If} $committedEnv == 1
    !insertmacro writePath $rawPath
  ${EndIf}
  !insertmacro components restore
  !insertmacro release
  !insertmacro refuse failed
complete:
SectionEnd
