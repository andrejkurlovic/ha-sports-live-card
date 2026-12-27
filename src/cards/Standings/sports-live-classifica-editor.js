import { LitElement, html, css } from 'lit';
import { divisionTables } from './sports-live-classifica.js';

class SportsLiveClassificaCardEditor extends LitElement {
  static get properties() {
    return {
      _config: { type: Object },
      hass: { type: Object },
      entities: { type: Array },
      groups: { type: Array },
      hasDivisions: { type: Boolean },
    };
  }

  constructor() {
    super();
    this.entities = [];
    this.groups = [];
    this.hasDivisions = false;
  }

  static get styles() {
    return css`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      label {
        font-size: 14px;
        color: var(--primary-text-color);
      }
      .field-label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        font-weight: 600;
      }
      input[type="text"],
      select, input[type="number"] {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      select:focus, input:focus {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -1px;
      }
      h3 {
        margin: 8px 0 0;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
      }
    `;
  }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this._config = { ...config };
  }

  get config() { return this._config; }

  updated(changedProperties) {
    if (changedProperties.has('hass')) {
      this._fetchEntities();
    }
    if ((changedProperties.has('_config') || changedProperties.has('hass')) && this._config && this._config.entity) {
      this._fetchGroups();
    }
  }

  _fireConfigChanged(newConfig) {
    this._config = newConfig;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: newConfig },
      bubbles: true,
      composed: true,
    }));
    this.requestUpdate();
  }

  _entityChanged(ev) {
    if (!this._config) return;
    const value = ev.detail.value;
    if (value === this._config.entity) return;
    this._fireConfigChanged({ ...this._config, entity: value });
  }

  _groupChanged(ev) {
    if (!this._config) return;
    const value = ev.target.value;
    if (value === this._config.selected_group) return;
    this._fireConfigChanged({ ...this._config, selected_group: value });
  }

  _switchChanged(ev) {
    if (!this._config) return;
    const target = ev.target;
    if (!target.dataset || !target.dataset.configValue) return;
    const key = target.dataset.configValue;
    const value = target.checked;
    if (this._config[key] === value) return;
    this._fireConfigChanged({ ...this._config, [key]: value });
  }

  _selectChanged(ev) {
    if (!this._config) return;
    const target = ev.target;
    if (!target.dataset || !target.dataset.configValue) return;
    const key = target.dataset.configValue;
    const value = target.value;
    if (this._config[key] === value) return;
    this._fireConfigChanged({ ...this._config, [key]: value });
  }

  _textChanged(ev) {
    if (!this._config) return;
    const target = ev.target;
    if (!target.dataset || !target.dataset.configValue) return;
    const key = target.dataset.configValue;
    const value = target.value;
    if (this._config[key] === value) return;
    this._fireConfigChanged({ ...this._config, [key]: value });
  }

  _numberChanged(ev) {
    if (!this._config) return;
    const target = ev.target;
    if (!target.dataset || !target.dataset.configValue) return;
    const key = target.dataset.configValue;
    const value = parseInt(target.value, 10);
    if (isNaN(value)) return;
    if (this._config[key] === value) return;
    this._fireConfigChanged({ ...this._config, [key]: value });
  }

  _fetchEntities() {
    if (!this.hass) return;
    this.entities = Object.keys(this.hass.states)
      .filter(id => {
        if (!id.startsWith('sensor.')) return false;
        const attrs = this.hass.states[id]?.attributes;
        return attrs?.sport !== undefined && Array.isArray(attrs?.standings_groups);
      })
      .sort();
  }

  _fetchGroups() {
    const entityId = this._config && this._config.entity;
    if (!this.hass || !entityId) {
      this.groups = [];
      return;
    }
    const stateObj = this.hass.states[entityId];
    if (stateObj && stateObj.attributes && stateObj.attributes.standings_groups) {
      this.groups = stateObj.attributes.standings_groups.map(g => g.name);
      const divisions = divisionTables(stateObj.attributes.standings_groups);
      this.hasDivisions = divisions.length > 0;
      if (this._config.view === 'division') this.groups.push(...divisions.map(d => d.name));
    } else {
      this.groups = [];
      this.hasDivisions = false;
    }
  }

  _viewChanged(ev) {
    if (!this._config) return;
    // A division name means nothing in the conference tables, so start again at "All".
    this._fireConfigChanged({ ...this._config, view: ev.target.value, selected_group: '' });
  }

  render() {
    if (!this._config || !this.hass) return html``;
    const currentEntity = this._config.entity || '';
    const entityInList = currentEntity && this.entities.includes(currentEntity);

    return html`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${currentEntity}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Settings</h3>
        ${this.hasDivisions ? html`
          <div>
            <label class="field-label">Tables</label>
            <select @change=${this._viewChanged}>
              <option value="conference" ?selected=${this._config.view !== 'division'}>By conference</option>
              <option value="division" ?selected=${this._config.view === 'division'}>By division</option>
            </select>
          </div>` : ''}
        <div>
          <label class="field-label">Group</label>
          <select @change=${this._groupChanged}>
            <option value="" ?selected=${!this._config.selected_group}>— All —</option>
            ${this.groups.map(g => html`
              <option value="${g}" ?selected=${g === this._config.selected_group}>${g}</option>
            `)}
          </select>
        </div>

        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${this._config.hide_header === true}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Compact Table (fewer columns)</label>
          <ha-switch
            .checked=${this._config.compact === true}
            data-config-value="compact"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Event Toasts (in-card)</label>
          <ha-switch
            .checked=${this._config.show_event_toasts === true}
            data-config-value="show_event_toasts"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div>
          <label class="field-label">Highlight Team (partial name match)</label>
          <input
            type="text"
            placeholder="e.g. Arsenal"
            .value=${this._config.highlight_team || ''}
            data-config-value="highlight_team"
            @change=${this._textChanged}
          />
        </div>

        <div>
          <label class="field-label">Max Teams Visible</label>
          <input
            type="number"
            min="1"
            max="50"
            .value=${this._config.max_teams_visible || 10}
            data-config-value="max_teams_visible"
            @change=${this._numberChanged}
          />
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${(this._config.skin || 'dark') === 'dark'}>Dark</option>
            <option value="light" ?selected=${this._config.skin === 'light'}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${this._config.language === 'en'}>English</option>
            <option value="it" ?selected=${this._config.language === 'it'}>Italiano</option>
            <option value="fr" ?selected=${this._config.language === 'fr'}>Français</option>
            <option value="es" ?selected=${this._config.language === 'es'}>Español</option>
            <option value="nl" ?selected=${this._config.language === 'nl'}>Nederlands</option>
          </select>
        </div>
      </div>
    `;
  }
}

customElements.define('sports-live-classifica-editor', SportsLiveClassificaCardEditor);
