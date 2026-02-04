import Image from 'next/image';
import type { ComponentProps } from 'react';

type ImageProps = Omit<ComponentProps<typeof Image>, 'src' | 'alt' >;

export const VardhamanLogo = (props: ImageProps) => (
  <Image
    src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Fvardhaman.png?alt=media&token=9eda2c13-94c8-4476-bf5d-b168427bcd29"
    alt="Vardhaman College of Engineering Logo"
    width={1058}
    height={164}
    priority
    {...props}
  />
);

export const AgentforgeLogo = (props: ImageProps) => (
  <Image
    src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Feventforge-removebg-preview.png?alt=media&token=aa648e9f-5c2e-4295-b249-c33b4d124ce2"
    alt="Agentforge Logo"
    width={1058}
    height={164}
    {...props}
  />
);

export const VencorpiaLogo = (props: ImageProps) => (
  <Image
    src="https://firebasestorage.googleapis.com/v0/b/agentforge-af647.firebasestorage.app/o/Logos%2Flogo.png?alt=media&token=9bf80b80-ba37-457b-99e5-b524bba24922"
    alt="Vencorpia Logo"
    width={512}
    height={512}
    {...props}
  />
);
