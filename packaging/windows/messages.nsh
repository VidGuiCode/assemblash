; Standard page controls use the Modern UI translations.
!macro text id en fr de
  LangString ${id} ${LANG_ENGLISH} "${en}"
  LangString ${id} ${LANG_FRENCH} "${fr}"
  LangString ${id} ${LANG_GERMAN} "${de}"
!macroend

!insertmacro text title "Install Assemblash" "Installer Assemblash" "Assemblash installieren"
!insertmacro text user "Only your Windows account uses this installation." "Seul votre compte Windows utilise cette installation." "Nur Ihr Windows-Konto verwendet diese Installation."
!insertmacro text repair "Repair or update Assemblash" "Réparer ou mettre à jour Assemblash" "Assemblash reparieren oder aktualisieren"
!insertmacro text repairButton "Repair" "Réparer" "Reparieren"
!insertmacro text where "Setup adds Assemblash to Start. Your projects and settings stay in your workspace." "Le programme ajoute Assemblash au menu Démarrer. Vos projets et vos paramètres restent dans votre espace de travail." "Setup fügt Assemblash zum Startmenü hinzu. Ihre Projekte und Einstellungen bleiben im Arbeitsbereich."
!insertmacro text desktop "Add a desktop shortcut" "Ajouter un raccourci sur le bureau" "Desktopverknüpfung erstellen"
!insertmacro text path "Add the CLI to my user PATH for new terminals" "Ajouter la CLI à mon PATH utilisateur pour les nouveaux terminaux" "CLI zum Benutzer-PATH für neue Terminals hinzufügen"
!insertmacro text open "Open Assemblash" "Ouvrir Assemblash" "Assemblash öffnen"
!insertmacro text blocked "Close Assemblash and its CLI clients. Check the installation folder and try again." "Fermez Assemblash et ses clients CLI. Vérifiez le dossier d’installation et réessayez." "Schließen Sie Assemblash und die CLI-Clients. Prüfen Sie den Installationsordner und versuchen Sie es erneut."
!insertmacro text collision "Setup cannot replace files from another installation. Check the destination and shortcuts." "Le programme ne peut pas remplacer les fichiers d’une autre installation. Vérifiez le dossier et les raccourcis." "Setup kann Dateien einer anderen Installation nicht ersetzen. Prüfen Sie das Ziel und die Verknüpfungen."
!insertmacro text failed "Setup could not finish. Check write permissions and free space. Your workspace is unchanged." "Échec de l’installation. Vérifiez les droits d’écriture et l’espace disponible. Votre espace de travail reste intact." "Setup konnte die Installation nicht abschließen. Prüfen Sie Schreibrechte und Speicherplatz. Ihr Arbeitsbereich bleibt unverändert."
!insertmacro text wrongArch "Use the setup file for your Windows processor." "Utilisez le fichier d’installation adapté à votre processeur Windows." "Verwenden Sie die Setup-Datei für Ihren Windows-Prozessor."
!insertmacro text remove "Remove Assemblash from this account? Your projects, fonts, exports and settings stay in your workspace." "Supprimer Assemblash de ce compte ? Vos projets, polices, exports et paramètres restent dans votre espace de travail." "Assemblash für dieses Konto entfernen? Projekte, Schriften, Exporte und Einstellungen bleiben im Arbeitsbereich."
!insertmacro text pathError "Setup cannot safely change your user PATH. Keep the PATH option off." "Le programme ne peut pas modifier le PATH utilisateur. Désactivez cette option." "Setup kann den Benutzer-PATH nicht sicher ändern. Lassen Sie die PATH-Option deaktiviert."
