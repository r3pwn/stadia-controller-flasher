import { useState } from 'react';
import ActionCard from '../components/core/ActionCard';
import Button from '../components/core/Button';
import ButtonStack from '../components/core/ButtonStack';
import ControllerButton from '../components/core/ControllerButton';
import Dialog from '../components/core/Dialog';
import IconButton from '../components/core/IconButton';
import InstructionCard from '../components/core/InstructionCard';
import KeyThingCard from '../components/core/KeyThingCard';
import LoadingContent from '../components/LoadingContent';
import ProgressCircle from '../components/core/ProgressCircle';
import ProgressBar from '../components/core/ProgressBar';
import Scrim from '../components/core/Scrim';
import Stepper, { Step } from '../components/Stepper';
import TopNav from '../components/TopNav';
import Footer from '../components/Footer';
import WarningBanner from '../components/WarningBanner';
import ErrorContent from '../components/ErrorContent';
import pairingMode from '../assets/Pairing_mode.svg';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 48 }}>
      <h2
        style={{
          color: '#e3e3e3',
          fontFamily: 'Google Sans, sans-serif',
          fontWeight: 500,
          fontSize: 20,
          lineHeight: '28px',
          textAlign: 'left',
          margin: '0 0 16px',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

const inlineRow: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 16,
  alignItems: 'center',
};

export default function ComponentSandbox() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>
      <h1>Component sandbox</h1>

      <Section title="Navigation">
        <div style={{ marginBottom: 24 }}>
          <TopNav />
        </div>
        <Footer />
      </Section>

      <Section title="Buttons">
        <ButtonStack style={{ width: 320 }}>
          <Button variant="brand" icon="arrow_right_alt">
            Brand with icon
          </Button>
          <Button variant="brand" icon="arrow_right_alt" iconSide="left">
            Icon left
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="stadiasecondary">Stadia secondary</Button>
          <Button variant="stadiatext">Stadia text</Button>
          <Button variant="outlined" icon="open_in_new">
            Outlined with icon
          </Button>
          <Button variant="text">Text</Button>
          <Button variant="brand" disabled>
            Disabled
          </Button>
        </ButtonStack>
      </Section>

      <Section title="Icon & controller buttons">
        <div style={inlineRow}>
          <IconButton icon="close" aria-label="close" />
          <IconButton icon="refresh" aria-label="retry" disabled />
          <ControllerButton variant="option" aria-label="the Menu button">
            more_horiz
          </ControllerButton>
          <ControllerButton variant="assistant" aria-label="the Google Assistant button">
            google_assistant
          </ControllerButton>
          <ControllerButton variant="btna" aria-label="the A button">
            A
          </ControllerButton>
          <ControllerButton variant="btny" aria-label="the Y button">
            Y
          </ControllerButton>
        </div>
      </Section>

      <Section title="Progress">
        <div style={{ ...inlineRow, flexDirection: 'column', alignItems: 'flex-start' }}>
          <ProgressBar value={65} aria-label="demo progress" />
          <ProgressBar aria-label="indeterminate progress" />
          <ProgressCircle />
          <LoadingContent
            major="Downloading Bluetooth mode update. Don’t unplug your controller."
            minor="This will only take a moment..."
          />
        </div>
      </Section>

      <Section title="Dialog & scrim">
        <Button
          variant="outlined"
          onClick={() => setDialogOpen((open) => !open)}
        >
          {dialogOpen ? 'Close dialog' : 'Open dialog'}
        </Button>
        {dialogOpen && (
          <>
            <Scrim />
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Dialog
                icon="info"
                title="Getting started with Bluetooth"
                description="This will switch your controller to Bluetooth mode so you can keep using it with other devices."
                checkbox={{
                  label: 'I understand my controller will no longer work with Stadia',
                  checked: false,
                  onChange: () => {},
                }}
                primaryButton={{
                  label: 'Continue',
                  onClick: () => setDialogOpen(false),
                }}
                secondaryButton={{
                  label: 'Cancel',
                  onClick: () => setDialogOpen(false),
                }}
              />
            </div>
          </>
        )}
      </Section>

      <Section title="Stepper">
        <Stepper>
          <Step label="Verify" state="completed" />
          <Step label="Unlock" state="active" />
          <Step label="Download" />
          <Step label="Install" />
        </Stepper>
      </Section>

      <Section title="Cards">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          <ActionCard
            title="Download the update"
            icon="download"
            metatext="Firmware 2.82115 (~60 MB)"
            time="~2 minutes"
            bottom={
              <ButtonStack>
                <Button variant="secondary">Start download</Button>
              </ButtonStack>
            }
          />
          <InstructionCard
            icon="bluetooth"
            diagramSrc={pairingMode}
            diagramAlt="Controller in pairing mode"
            title="Put your controller in pairing mode"
            metatext="Hold the pairing button until the light flashes orange."
          />
          <KeyThingCard
            icon="usb"
            heading="Plug in your controller"
            content="Use a USB-C cable connected to a computer."
            bottom={<span style={{ color: '#7fcfff' }}>Learn more</span>}
          />
        </div>
      </Section>

      <Section title="Status">
        <WarningBanner>
          <strong>WARNING: </strong>
          This utility can brick your device; everything is work in progress and
          experimental.
        </WarningBanner>
        <div style={{ marginTop: 24 }}>
          <ErrorContent>
            Something went wrong.
            <br />
            Please try again later.
            <Button variant="outlined" icon="open_in_new">
              Help Center
            </Button>
          </ErrorContent>
        </div>
      </Section>
    </div>
  );
}
