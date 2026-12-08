# SiriusXM

Satellitenradio: sehen, was Ihr SiriusXM-Sender spielt.

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **SiriusXM** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist: die Integration erscheint in der Liste.

## Konfiguration

Öffnen Sie den Tab **Konfiguration** und füllen Sie aus:

- **Sender**: die Kennung des SiriusXM-Senders (Standard `siriusxmhits1`).
- **Aktualisierungsintervall**: wie oft der aktuelle Titel gelesen wird, in Sekunden (60 bis 3600).

Die Integration liest die SiriusXM-Cloud: Sie benötigt Internet und funktioniert überall, wo der Dienst erreichbar ist. Es wird kein Konto verlangt.

## Verwendung

Gehen Sie zu **Erkennung** und fügen Sie das Gerät **SiriusXM** hinzu: es zeigt Wiedergabestatus, Titel und Künstler des Senders (nur lesbar).

## Szenen und Dashboards

- **Auslöser** _Titel gewechselt_: wird ausgelöst, wenn der Sender einen neuen Titel spielt. Optionaler Filter auf den Künstler; Variablen `title`, `artist` und `channel`.
- **Aktion** _Aktuellen Titel lesen_: liest den aktuellen Titel eines Senders (standardmäßig des konfigurierten) und gibt `title`, `artist` und `playing` an die folgenden Aktionen weiter.
- **Widget** _Aktuelle Wiedergabe_: Titel, Künstler, Sender und ein Aktualisieren-Knopf.

## Hilfe

Eine Frage oder ein Problem? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-siriusxm/issues).
