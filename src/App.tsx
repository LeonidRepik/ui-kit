import { useMemo, useState } from "react";

import "./App.css";
import avatar from "./assets/react.svg";
import { Alert } from "./components/Alert/Alert";
import { Badge } from "./components/Badge/Badge";
import { Box } from "./components/Box/Box";
import { Breadcrumbs } from "./components/Breadcrumbs/Breadcrumbs";
import { Button } from "./components/Button/Button";
import { ButtonGroup } from "./components/ButtonGroup/ButtonGroup";
import { Blockquote } from "./components/Blockquote/Blockquote";
import { Card } from "./components/Card/Card";
import { Checkbox } from "./components/Checkbox/Checkbox";
import { Container } from "./components/Container/Container";
import { Divider } from "./components/Divider/Divider";
import { Flex } from "./components/Flex/Flex";
import { Grid } from "./components/Grid/Grid";
import { Heading } from "./components/Heading/Heading";
import { IconButton } from "./components/IconButton/IconButton";
import { Image } from "./components/Image/Image";
import { Input } from "./components/Input/Input";
import { Link } from "./components/Link/Link";
import { List } from "./components/List/List";
import { Navbar } from "./components/Navbar/Navbar";
import { Page } from "./components/Page/Page";
import { Pagination } from "./components/Pagination/Pagination";
import { Paragraph } from "./components/Paragraph/Paragraph";
import { Radio } from "./components/Radio/Radio";
import { Select } from "./components/Select/Select";
import { Spacer } from "./components/Spacer/Spacer";
import { Spinner } from "./components/Spinner/Spinner";
import { Stack } from "./components/Stack/Stack";
import { Switch } from "./components/Switch/Switch";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { Text } from "./components/Text/Text";
import { Textarea } from "./components/Textarea/Textarea";
import { Tabs } from "./components/Tabs/Tabs";
import { getStateAttributes } from "./utils/state";
import type { UIStateProps, UIVariant } from "./utils/state";

const componentTree = [
  {
    title: "Layout",
    items: [
      "Container",
      "Page",
      "Grid",
      "Flex",
      "Stack (HStack/VStack)",
      "Box",
      "Spacer",
      "Divider",
    ],
  },
  {
    title: "Typography",
    items: ["Text", "Heading", "Paragraph", "Link", "Code", "Blockquote", "List"],
  },
  {
    title: "Actions",
    items: ["Button", "IconButton", "ButtonGroup"],
  },
  {
    title: "Forms",
    items: ["Input", "Textarea", "Select", "Checkbox", "Radio", "Switch"],
  },
  {
    title: "Feedback",
    items: ["Alert", "Badge", "Spinner"],
  },
  {
    title: "Navigation",
    items: ["Breadcrumbs", "Navbar", "Sidebar", "Tabs", "Pagination"],
  },
  {
    title: "Data",
    items: ["Card"],
  },
];

const componentDescriptions: Record<string, string> = {
  Container: "Centers content with responsive max-widths and padding.",
  Page: "Full-height page wrapper with optional vertical padding.",
  Grid: "CSS grid layout with configurable columns and gaps.",
  Flex: "Flex row/column layout with alignment and spacing.",
  "Stack (HStack/VStack)": "Vertical or horizontal stack with consistent gaps.",
  Box: "Basic surface wrapper with padding and optional border.",
  Spacer: "Fixed spacing block for vertical or horizontal gaps.",
  Divider: "Horizontal or vertical separator line.",
  Text: "Inline text with tone and size variants.",
  Heading: "Semantic headings with size levels.",
  Paragraph: "Body copy with optional lead style.",
  Link: "Anchor link with underline and variants.",
  Code: "Inline monospace code styling.",
  Blockquote: "Highlighted quote block.",
  List: "Ordered or unordered list styling.",
  Button: "Primary action button with multiple states and variants.",
  IconButton: "Icon-only button for compact actions.",
  ButtonGroup: "Grouped actions aligned together.",
  Input: "Text input with label and helper text.",
  Textarea: "Multi-line text field with label and helper text.",
  Select: "Single select dropdown with label.",
  Checkbox: "Checkbox input with label.",
  Radio: "Radio input with label.",
  Switch: "Toggle switch input.",
  Alert: "Status message for info, success, warning, danger.",
  Badge: "Compact status label.",
  Spinner: "Animated loading indicator.",
  Breadcrumbs: "Hierarchical navigation trail.",
  Navbar: "Top navigation bar with brand and actions.",
  Sidebar: "Side navigation list.",
  Tabs: "Tab navigation with active state.",
  Pagination: "Page navigation controls.",
  Card: "Surface container for grouped content.",
};

const statefulComponents = new Set([
  "Button",
  "IconButton",
  "Link",
  "Input",
  "Textarea",
  "Select",
  "Checkbox",
  "Radio",
  "Switch",
]);

const variantComponents = new Set([
  "Button",
  "IconButton",
  "Link",
  "Input",
  "Textarea",
  "Select",
  "Checkbox",
  "Radio",
  "Switch",
]);

function renderPreview(name: string, variant: UIVariant, state: UIStateProps) {
  const stateProps = statefulComponents.has(name) ? state : {};
  const variantProp = variantComponents.has(name) ? variant : undefined;
  switch (name) {
    case "Container":
      return (
        <Container>
          <Box surface padding="md">Container content</Box>
        </Container>
      );
    case "Page":
      return (
        <Page padded={false}>
          <Box surface padding="md">Page content</Box>
        </Page>
      );
    case "Grid":
      return (
        <Grid columns={2} gap="md">
          <Box surface padding="md">Item 1</Box>
          <Box surface padding="md">Item 2</Box>
        </Grid>
      );
    case "Flex":
      return (
        <Flex gap="sm">
          <Badge>Left</Badge>
          <Badge tone="success">Right</Badge>
        </Flex>
      );
    case "Stack (HStack/VStack)":
      return (
        <Stack gap="sm">
          <Text>Item one</Text>
          <Text>Item two</Text>
        </Stack>
      );
    case "Box":
      return <Box surface padding="md">Box content</Box>;
    case "Spacer":
      return (
        <Stack gap="sm">
          <Badge>Above</Badge>
          <Spacer size="md" />
          <Badge tone="success">Below</Badge>
        </Stack>
      );
    case "Divider":
      return (
        <Stack gap="sm">
          <Text>Above</Text>
          <Divider />
          <Text>Below</Text>
        </Stack>
      );
    case "Text":
      return <Text tone="muted">Sample text</Text>;
    case "Heading":
      return <Heading level={3}>Heading preview</Heading>;
    case "Paragraph":
      return <Paragraph>Paragraph preview text.</Paragraph>;
    case "Link":
      return <Link href="#">Example link</Link>;
    case "Code":
      return (
        <Text>
          Run <code className="app-inline-code">npm run build</code>
        </Text>
      );
    case "Blockquote":
      return <Blockquote>Design fast, build faster.</Blockquote>;
    case "List":
      return <List items={["First", "Second", "Third"]} />;
    case "Button":
      return (
        <Button variant={variantProp} {...stateProps}>
          Primary button
        </Button>
      );
    case "IconButton":
      return (
        <IconButton aria-label="Star" variant={variantProp} {...stateProps}>
          ⭐
        </IconButton>
      );
    case "ButtonGroup":
      return (
        <ButtonGroup>
          <Button variant={variant} {...stateProps}>
            One
          </Button>
          <Button variant="secondary">Two</Button>
        </ButtonGroup>
      );
    case "Input":
      return (
        <Input label="Email" placeholder="you@example.com" variant={variantProp} {...stateProps} />
      );
    case "Textarea":
      return (
        <Textarea
          label="Message"
          placeholder="Type here..."
          variant={variantProp}
          {...stateProps}
        />
      );
    case "Select":
      return (
        <Select
          label="Role"
          options={[
            { label: "Designer", value: "design" },
            { label: "Engineer", value: "eng" },
          ]}
          variant={variantProp}
          {...stateProps}
        />
      );
    case "Checkbox":
      return <Checkbox label="Accept terms" variant={variantProp} {...stateProps} />;
    case "Radio":
      return <Radio name="plan" label="Standard" variant={variantProp} {...stateProps} />;
    case "Switch":
      return <Switch label="Enable alerts" variant={variantProp} {...stateProps} />;
    case "Alert":
      return <Alert title="Info">This is an alert message.</Alert>;
    case "Badge":
      return <Badge tone="warning">Preview</Badge>;
    case "Spinner":
      return <Spinner />;
    case "Breadcrumbs":
      return (
        <Breadcrumbs
          items={[
            { label: "Home", href: "#" },
            { label: "Library", href: "#" },
            { label: "Data" },
          ]}
        />
      );
    case "Navbar":
      return (
        <Navbar
          brand="Brand"
          items={[
            { label: "Home", href: "#" },
            { label: "Docs", href: "#" },
          ]}
        />
      );
    case "Sidebar":
      return (
        <Sidebar
          title="Menu"
          items={[{ label: "Overview", href: "#" }, { label: "Components", href: "#" }]}
        />
      );
    case "Tabs":
      return (
        <Tabs
          tabs={[{ id: "one", label: "One" }, { id: "two", label: "Two" }]}
          activeId="one"
        />
      );
    case "Pagination":
      return <Pagination page={2} totalPages={5} />;
    case "Card":
      return <Card title="Card title">Card content</Card>;
    default:
      return null;
  }
}

const stateList = [
  "default",
  "hover",
  "active",
  "focus",
  "disabled",
  "loading",
  "selected",
  "pressed",
  "visited",
  "expanded",
  "invalid",
  "success",
  "warning",
  "danger",
  "outline",
  "ghost",
];

function App() {
  const tabs = useMemo(
    () => [
      { id: "components", label: "Components" },
      { id: "examples", label: "Examples" },
      { id: "about", label: "About" },
    ],
    []
  );
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "components");
  const [activeComponent, setActiveComponent] = useState("Button");
  const [selectedVariant, setSelectedVariant] = useState<UIVariant>("primary");
  const [selectedStates, setSelectedStates] = useState<UIStateProps>({
    isLoading: false,
    isSelected: false,
    isPressed: false,
    isExpanded: false,
    isInvalid: false,
    isDisabled: false,
    isHovered: false,
    isActive: false,
    isFocused: false,
    isVisited: false,
  });
  const stateKeys = [
    "isLoading",
    "isSelected",
    "isPressed",
    "isExpanded",
    "isInvalid",
    "isDisabled",
    "isHovered",
    "isActive",
    "isFocused",
    "isVisited",
  ] as const;
  const variants: UIVariant[] = [
    "primary",
    "secondary",
    "tertiary",
    "success",
    "warning",
    "danger",
    "outline",
    "ghost",
  ];

  return (
    <Page>
      <Navbar
        brand="Leo UI Kit"
        items={[
          { label: "Docs", href: "#" },
          { label: "Components", href: "#" },
          { label: "Themes", href: "#" },
        ]}
        actions={<Button variant="secondary">Get started</Button>}
      />
      <Container>
        <section className="app-hero">
          <div>
            <Badge>UI Toolkit</Badge>
            <Heading level={1}>Design fast, build faster</Heading>
            <Paragraph lead>
              A polished set of React components with consistent states, tokens, and themes.
            </Paragraph>
            <Flex gap="md">
              <Button>Explore components</Button>
              <Button variant="tertiary">View examples</Button>
            </Flex>
          </div>
          <Card title="Live status" description="Tokens + themes ready">
            <Stack gap="md">
              <Text tone="muted">Current version</Text>
              <Heading level={3}>0.0.2</Heading>
              <Spinner />
            </Stack>
          </Card>
        </section>

        <section className="app-layout">
          <Sidebar title="Navigation">
            <Stack gap="sm">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "primary" : "ghost"}
                  className="app-tab-button"
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </Button>
              ))}
              <Divider />
              <Text tone="muted">Component tree</Text>
              <div className="app-tree">
                {componentTree.map((group) => (
                  <div key={group.title} className="app-tree__group">
                    <Text tone="muted">{group.title}</Text>
                    <ul className="app-tree__list">
                      {group.items.map((item) => (
                        <li key={item} className="app-tree__item">
                          <button
                            type="button"
                            className={`app-tree__button ${
                              activeComponent === item ? "is-active" : ""
                            }`.trim()}
                            onClick={() => setActiveComponent(item)}
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Stack>
          </Sidebar>

          <div className="app-content">
            {activeTab === "components" ? (
              <section className="app-section">
                <Grid columns={2} gap="lg">
                  <Box surface padding="lg">
                    <Heading level={3}>States available</Heading>
                    <Paragraph>
                      Interactive components accept consistent state props and variants.
                    </Paragraph>
                    <List items={stateList} />
                    <Divider />
                    <Paragraph>
                      Example states for Button:
                      <code className="app-inline-code">
                        {` { isLoading, isSelected, isInvalid, variant: "success" } `}
                      </code>
                    </Paragraph>
                  </Box>
                  <Box surface padding="lg">
                    <Heading level={3}>Quick preview</Heading>
                    <Paragraph>
                      {componentDescriptions[activeComponent] ??
                        "Select a component to see details."}
                    </Paragraph>
                    <div className="app-preview-controls">
                      <label className="app-control">
                        <Text tone="muted">Variant</Text>
                        <Select
                          options={variants.map((v) => ({ label: v, value: v }))}
                          value={selectedVariant}
                          onChange={(event) =>
                            setSelectedVariant(event.target.value as UIVariant)
                          }
                        />
                      </label>
                      <div className="app-control app-control--states">
                        <Text tone="muted">States</Text>
                        <div className="app-control__grid">
                          {stateKeys.map((key) => (
                            <Checkbox
                              key={key}
                              label={key.replace(/^is/, "")}
                              checked={Boolean(selectedStates[key])}
                              onChange={(event) =>
                                setSelectedStates((prev) => ({
                                  ...prev,
                                  [key]: event.target.checked,
                                }))
                              }
                              id={`state-${key}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <Divider />
                    <div
                      className={`app-preview ui-control ui-variant--${selectedVariant} ${
                        getStateAttributes(selectedStates).stateClassName
                      }`.trim()}
                      {...getStateAttributes(selectedStates).ariaAttributes}
                      {...getStateAttributes(selectedStates).dataAttributes}
                    >
                      {renderPreview(activeComponent, selectedVariant, selectedStates)}
                    </div>
                  </Box>
                </Grid>
              </section>
            ) : null}

            {activeTab === "examples" ? (
              <section className="app-section">
                <Grid columns={2} gap="lg">
              <Card title="1. Sign-in card" description="Card + Input + Button">
                <Stack gap="md">
                  <Input label="Email" placeholder="you@example.com" />
                  <Input label="Password" type="password" placeholder="••••••••" />
                  <Button>Sign in</Button>
                </Stack>
              </Card>
              <Card title="2. Notification banner" description="Alert + ButtonGroup">
                <Alert title="Update available" tone="info">
                  A newer version is ready to install.
                  <Spacer size="sm" />
                  <ButtonGroup>
                    <Button>Update</Button>
                    <Button variant="secondary">Later</Button>
                  </ButtonGroup>
                </Alert>
              </Card>
              <Card title="3. Pricing tiles" description="Grid + Badge + Button">
                <Grid columns={2} gap="md">
                  <Box surface padding="md">
                    <Heading level={4}>Starter</Heading>
                    <Text tone="muted">$9/month</Text>
                    <Button variant="secondary">Choose</Button>
                  </Box>
                  <Box surface padding="md">
                    <Heading level={4}>Pro</Heading>
                    <Badge tone="success">Popular</Badge>
                    <Button>Choose</Button>
                  </Box>
                </Grid>
              </Card>
              <Card title="4. Inline settings" description="Switch + Text">
                <Flex justify="between" align="center">
                  <Text>Enable weekly digest</Text>
                  <Switch />
                </Flex>
              </Card>
              <Card title="5. Form stack" description="Textarea + Select + Button">
                <Stack gap="md">
                  <Textarea label="Notes" placeholder="Type notes..." />
                  <Select
                    label="Priority"
                    options={[
                      { label: "Low", value: "low" },
                      { label: "High", value: "high" },
                    ]}
                  />
                  <Button variant="tertiary">Save draft</Button>
                </Stack>
              </Card>
              <Card title="6. Navigation slice" description="Breadcrumbs + Pagination">
                <Stack gap="md">
                  <Breadcrumbs
                    items={[
                      { label: "Home", href: "#" },
                      { label: "Docs", href: "#" },
                      { label: "Components" },
                    ]}
                  />
                  <Pagination page={2} totalPages={5} />
                </Stack>
              </Card>
              <Card title="7. Status row" description="Badge + Spinner + Text">
                <Flex gap="sm" align="center">
                  <Badge tone="warning">Processing</Badge>
                  <Spinner size="sm" />
                  <Text tone="muted">Syncing data…</Text>
                </Flex>
              </Card>
              <Card title="8. Toolbar" description="IconButton + ButtonGroup">
                <Flex gap="sm" align="center">
                  <IconButton aria-label="Star">⭐</IconButton>
                  <IconButton aria-label="Search">🔍</IconButton>
                  <ButtonGroup>
                    <Button>Edit</Button>
                    <Button variant="secondary">
                      Share
                    </Button>
                  </ButtonGroup>
                </Flex>
              </Card>
              <Card title="9. Newsletter" description="Input + Button">
                <Flex gap="sm" align="center">
                  <Input placeholder="Email address" />
                  <Button>Subscribe</Button>
                </Flex>
              </Card>
              <Card title="10. Support form" description="Checkbox + Radio + Button">
                <Stack gap="sm">
                  <Radio name="plan" label="Standard plan" />
                  <Radio name="plan" label="Enterprise plan" />
                  <Checkbox label="Need a demo" />
                  <Button variant="secondary">Request info</Button>
                </Stack>
              </Card>
            </Grid>
              </section>
            ) : null}

            {activeTab === "about" ? (
              <section className="app-section">
                <Grid columns={2} gap="lg">
                  <Box surface padding="lg">
                    <Heading level={2}>Leonid Repik</Heading>
                    <Paragraph>
                      Creator of Leo UI Kit. Building a cohesive design system for product teams.
                    </Paragraph>
                    <Divider />
                    <Text tone="muted">Contact</Text>
                    <Link href="mailto:repiklleonid@gmail.com">repiklleonid@gmail.com</Link>
                  </Box>
                  <Box surface padding="lg" className="app-avatar">
                    <Image src={avatar} alt="Leonid Repik" className="app-avatar__image" rounded />
                  </Box>
                </Grid>
              </section>
            ) : null}
          </div>
        </section>
      </Container>
    </Page>
  );
}

export default App;
