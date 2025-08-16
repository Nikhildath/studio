import { WebviewFrame } from '@/components/webview-frame';

export default function Home() {
  return (
    <main className="flex h-[100dvh] w-screen flex-col items-center justify-center bg-background">
      <div className="h-full w-full">
        <WebviewFrame url="https://nikhildath.github.io/aquaclima" />
      </div>
    </main>
  );
}
