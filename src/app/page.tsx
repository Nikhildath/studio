import { WebviewFrame } from '@/components/webview-frame';

export default function Home() {
  return (
    <main className="h-screen w-screen bg-background">
      <WebviewFrame url="https://nikhildath.github.io/aquaclima" />
    </main>
  );
}
