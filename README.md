# 📱 React Phone Input

An animated, accessible React Phone Input component with a searchable country selector bottom sheet, automatic dial-code detection, national digit formatting, and mobile-first auto-dismissal on validation.

## 🖼️ Screenshots

### Input States & Sizes (Light & Dark Mode)

![React Phone Input states and sizes in light and dark mode](./assets/preview.png)

### Searchable Country Selector

| Light Mode | Dark Mode (Live Search) |
| :---: | :---: |
| ![Country selector bottom sheet in light mode](./assets/country-picker-light.png) | ![Country selector bottom sheet in dark mode with search highlighting](./assets/country-picker-dark.png) |

## 📥 Installation

Install the package and its peer dependencies via npm:

```bash
npm install react-phone-input-dkhandelwal framer-motion lucide-react
```

*Note: Since it's a React component styled with Tailwind CSS, you'll need `react`, `react-dom`, `framer-motion`, and `lucide-react` installed in your project, and your Tailwind `content` / `@source` configuration should scan `node_modules/react-phone-input-dkhandelwal/dist`.*

## 🚀 Quick Start

```tsx
import {
  PhoneInput,
  type PhoneInputChangeResult,
} from "react-phone-input-dkhandelwal";

export default function MyPhoneForm() {
  const handleChange = (result: PhoneInputChangeResult) => {
    console.log(result.e164, result.isValid, result.country.code);
  };

  return (
    <PhoneInput
      defaultCountry="US"
      size="md"
      onChange={handleChange}
    />
  );
}
```

## 🏷️ Props Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `defaultCountry` | `FlagCountryCode` | `"US"` | Initial or default country ISO code. |
| `defaultValue` | `string` | `""` | Initial raw or formatted phone number value. |
| `onChange` | `(result: PhoneInputChangeResult) => void` | `undefined` | Callback fired on every change with `formatted`, `e164`, `country`, and `isValid`. |
| `placeholder` | `string` | `"Phone number"` | Placeholder text shown when empty. |
| `countries` | `readonly CountryOption[]` | `DEFAULT_COUNTRIES` | Custom list of countries for dial-code detection and dropdown selection. |
| `allowCountrySelect` | `boolean` | `true` | Enables or disables the searchable country picker on flag click. |
| `showValidation` | `boolean` | `true` | Shows the validation checkmark when the phone number reaches valid length. |
| `helperText` | `string \| false` | `"Type your country code (e.g. +91) — the flag updates automatically."` | Helper text shown below the input; pass `false` to hide. |
| `invalidCodeMessage` | `string` | `"Invalid country code — pick a country."` | Error message shown when an unrecognized country code is entered. |
| `autoFocus` | `boolean` | `true` | Automatically focuses the phone input on mount. |
| `blurOnValid` | `boolean` | `true` | Automatically blurs the input (closing the mobile keyboard) once the number reaches valid length. |
| `caretColor` | `string` | `"var(--theme-primary, #FF0084)"` | Caret/cursor CSS color value. |
| `disabled` | `boolean` | `false` | Disables the input and country selector. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Visual size variant of the phone input. |
| `className` | `string` | `undefined` | Additional Tailwind CSS classes applied to the outer capsule. |

## 🎛 Features

- **Automatic Dial-Code Detection:** Type `+91`, `91`, or `0091` and the country flag and formatting update automatically.
- **Searchable Country Bottom Sheet:** Animated country picker with search highlighting, keyboard navigation, and active-country auto-scroll.
- **National Formatting & E.164 Output:** Formats digits per country (`groups`, `useParens`) while emitting clean E.164 strings and `isValid` state.
- **Mobile-First Keyboard Handling:** Uses `type="tel"` / `inputMode="tel"` and automatically blurs the input when validation completes (`blurOnValid`).
- **Accessible & Motion-Aware:** Full ARIA attributes (`aria-invalid`, `aria-describedby`, `role="listbox"`) and `useReducedMotion()` support.

## 📖 Documentation

For source code and examples, visit the [GitHub Repository](https://github.com/dkhandelwal2/react-phone-input).

## 🤝 Contributing

Contributions are always welcome! If you have a great idea or spot a bug, feel free to open an issue or submit a pull request:

[https://github.com/dkhandelwal2/react-phone-input/issues](https://github.com/dkhandelwal2/react-phone-input/issues)

## 📄 License

MIT
