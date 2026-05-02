import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";

export interface WaitlistEmailProps {
  appName: string;
}

export default function WaitlistConfirmationEmail({
  appName,
}: WaitlistEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>You&apos;re on the {appName} waitlist.</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>You&apos;re in. 🎉</Heading>
          <Text style={text}>
            Thanks for joining the {appName} waitlist. We&apos;ll email you the
            moment we open the gates — usually with a launch discount attached.
          </Text>
          <Text style={text}>
            In the meantime, reply with what you&apos;re building. We love
            hearing from early supporters.
          </Text>
          <Hr style={hr} />
          <Text style={footer}>
            {appName} · You received this because you joined the waitlist.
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
const hr = { borderColor: "#e5e7eb", margin: "24px 0" };
const footer = { color: "#9ca3af", fontSize: "12px" };
