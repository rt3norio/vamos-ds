import { useState } from "react";
import { Pill } from "./components/Pill";
import { Input } from "./components/Input";
import styles from "./Showcase.module.css";

export function Showcase() {
  const [email, setEmail] = useState("");
  const emailError =
    email.length > 0 && !email.includes("@") ? "Enter a valid email." : undefined;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>vamos-ds</h1>
        <p className={styles.subtitle}>
          A small, accessible React design system. Components render below;
          the full catalog lives in Storybook (<code>npm run storybook</code>).
        </p>
      </header>

      <Section title="Pill" description="Compact label for status, tags, and metadata.">
        <Group label="Variants">
          <Pill variant="neutral">Neutral</Pill>
          <Pill variant="primary">Primary</Pill>
          <Pill variant="success">Success</Pill>
          <Pill variant="warning">Warning</Pill>
          <Pill variant="danger">Danger</Pill>
          <Pill variant="outline">Outline</Pill>
        </Group>
        <Group label="Sizes">
          <Pill size="sm" variant="primary">Small</Pill>
          <Pill size="md" variant="primary">Medium</Pill>
          <Pill size="lg" variant="primary">Large</Pill>
        </Group>
        <Group label="Dismissible">
          <Pill variant="neutral" onDismiss={() => undefined}>react</Pill>
          <Pill variant="primary" onDismiss={() => undefined}>typescript</Pill>
          <Pill variant="success" onDismiss={() => undefined}>shipped</Pill>
        </Group>
      </Section>

      <Section title="Input" description="Single-line text field with label, helper, and validation states.">
        <Group label="States" column>
          <Input label="Default" placeholder="Type something" />
          <Input
            label="With helper"
            placeholder="you@example.com"
            helperText="We'll never share your email."
          />
          <Input
            label="With error"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            errorText={emailError}
          />
          <Input label="Required" required placeholder="Required field" />
          <Input label="Disabled" disabled value="disabled@example.com" />
        </Group>
        <Group label="Sizes" column>
          <Input size="sm" label="Small" placeholder="sm" />
          <Input size="md" label="Medium" placeholder="md" />
          <Input size="lg" label="Large" placeholder="lg" />
        </Group>
      </Section>
    </main>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <p className={styles.sectionDesc}>{description}</p>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function Group({
  label,
  children,
  column,
}: {
  label: string;
  children: React.ReactNode;
  column?: boolean;
}) {
  return (
    <div className={styles.group}>
      <span className={styles.groupLabel}>{label}</span>
      <div className={column ? styles.stack : styles.row}>{children}</div>
    </div>
  );
}
