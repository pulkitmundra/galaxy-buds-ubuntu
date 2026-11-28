import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import {BudsIndicator} from './budsQuickToggle.js';

export default class BudsQuickToggleExtension extends Extension {
    enable() {
        this._indicator = new BudsIndicator(this);
    }

    disable() {
        // This extension uses the 'unlock-dialog' session mode so the
        // systemd-logind handle-lid-switch pre-sleep inhibitor and BlueZ /
        // MacroDroid lid-close handoff keep working while the screen is
        // idle-locked. Zero keyboard signals are connected, and
        // Main.sessionMode.allowSettings hides preferences on the lock screen.
        this._indicator.destroy();
        this._indicator = null;
    }
}
