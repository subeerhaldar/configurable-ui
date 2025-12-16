# Configurable UI

A production-ready Angular 20 web application that is completely JSON-driven and multi-tenant customizable.

## Features

- Dynamic page rendering from JSON configurations
- Extensive form engine with validation and cascading rules
- Multi-tenant support with customizable overrides
- Admin UI for configuration management
- Signals-based state management
- Reactive Forms

## Architecture

### Core Services

- **JsonConfigService**: Loads and merges JSON configurations
- **RuleEvaluationService**: Evaluates conditional rules for dynamic behavior
- **TenantConfigService**: Handles tenant resolution and overrides
- **MockDataGeneratorService**: Generates test data for forms

### Components

- **PageRendererComponent**: Renders entire pages from JSON
- **SectionRendererComponent**: Renders page sections
- **ControlRendererComponent**: Renders individual form controls
- **NavigationComponent**: Dynamic navigation menu
- **AdminComponent**: Configuration management UI

## JSON Schemas

### Page Configuration

```json
{
  "id": "string",
  "route": "string",
  "title": "string",
  "description": "string",
  "cssClass": "string",
  "sections": [SectionConfig],
  "rules": [Rule]
}
```

### Section Configuration

```json
{
  "id": "string",
  "title": "string",
  "layout": "grid|flex|column",
  "columns": number,
  "cssClass": "string",
  "controls": [ControlConfig],
  "rules": [Rule]
}
```

### Control Configuration

```json
{
  "id": "string",
  "type": "text|number|email|password|textarea|dropdown|multiselect|checkbox|radio|toggle|date|file|label|questionnaire",
  "label": "string",
  "placeholder": "string",
  "helpText": "string",
  "required": boolean,
  "defaultValue": any,
  "validation": [ValidationRule],
  "options": [Option],
  "cssClass": "string",
  "enabled": boolean,
  "visible": boolean,
  "rules": [Rule]
}
```

### Rules and Actions

Rules define conditional logic:

```json
{
  "condition": "country == 'India'",
  "actions": [
    {
      "type": "show|hide|enable|disable|setValue|setOptions",
      "target": "controlId",
      "value": any
    }
  ]
}
```

### Tenant Overrides

```json
{
  "tenantId": "string",
  "pages": {
    "pageId": {
      // Partial PageConfig overrides
    }
  }
}
```

## How to Add New Pages

1. Add the page ID to `src/assets/configs/pages.json`
2. Create `src/assets/configs/pages/{pageId}.json` with the page configuration
3. The page will automatically appear in navigation

## Cascading Rules

Rules are evaluated based on form data changes. Conditions use simple expressions like `field == value`. Actions can show/hide/enable/disable controls or set values dynamically.

Example: If country is "India", show state dropdown.

## Tenant Customization

Tenants are resolved by subdomain (e.g., tenant1.app.com). Override files in `src/assets/configs/tenants/{tenantId}.json` allow customization of labels, visibility, CSS, and rules.

## Running the Application

```bash
ng serve
```

Navigate to `http://localhost:4200`

## Admin Panel

Access `/admin` to edit page configurations via JSON editor.

## Technologies

- Angular 20
- RxJS
- SCSS
- TypeScript (strict mode)
