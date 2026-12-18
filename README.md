# @d_khandelwal/react-phone-input

An animated, accessible React Phone Input component with country selector bottom sheet, automatic dial-code detection, national formatting, and `sm` / `md` / `lg` size variants — built with `shadcn/ui` and `framer-motion`.

## Installation

```bash
npm install @d_khandelwal/react-phone-input framer-motion lucide-react
```

## Usage

```tsx
import { PhoneInput, type PhoneInputChangeResult } from "@d_khandelwal/react-phone-input";

export function Example() {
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

> **Note:** This component uses Tailwind CSS utility classes. Make sure your Tailwind `content` / `@source` configuration scans `node_modules/@d_khandelwal/react-phone-input/dist`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultCountry` | `FlagCountryCode` | `"US"` | Initial ISO country code |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Input size variant |
| `value` | `string` | — | Controlled phone value |
| `onChange` | `(result: PhoneInputChangeResult) => void` | — | Called with formatted value, E.164 string, country, and validity |
| `countries` | `readonly CountryOption[]` | `DEFAULT_COUNTRIES` | Custom list of countries |
| `disabled` | `boolean` | `false` | Disables the input and selector |
| `allowCountrySelect` | `boolean` | `true` | Allows opening the country picker |
| `showValidation` | `boolean` | `true` | Displays valid/invalid status indicator |

## License

MIT
