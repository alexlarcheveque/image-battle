import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export interface WelcomeEmailProps {
  name?: string;
  appName: string;
  appUrl: string;
}

export default function WelcomeEmail({
  name = "there",
  appName,
  appUrl,
}: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Welcome to {appName} — let&apos;s get you shipping.</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Welcome to {appName} 🚀</Heading>
          <Text style={text}>
            Hey {name}, thanks for signing up. You&apos;re all set to start
            building.
          </Text>
          <Section style={{ textAlign: "center", margin: "24px 0" }}>
            <Button href={`${appUrl}/dashboard`} style={button}>
              Open dashboard
            </Button>
          </Section>
          <Text style={text}>
            Reply to this email if you ever get stuck — a real human will read
            it.
          </Text>
          <Hr style={hr} />
          <Text style={footer}>
            {appName} · You received this because you signed up.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = { backgroundColor: "#f6f9fc", fontFamily: "Inter, sans-serif" };
const container = {
  backgroundColor: "#ffffff",
  margin: "40px auto",
  padding: "32px",
  maxWidth: "560px",
  borderRadius: "8px",
};
const h1 = { fontSize: "24px", fontWeight: 700 as const, margin: "0 0 16px" };
const text = { fontSize: "15px", lineHeight: "24px", color: "#374151" };
const button = {
  backgroundColor: "#111827",
  color: "#ffffff",
  padding: "12px 20px",
  borderRadius: "6px",
  textDecoration: "none",
  fontWeight: 600 as const,
};
const hr = { borderColor: "#e5e7eb", margin: "24px 0" };
const footer = { color: "#9ca3af", fontSize: "12px" };
