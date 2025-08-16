import { WebviewFrame } from '@/components/webview-frame';

export default function Home() {
  return (
    <main className="flex h-[100dvh] w-screen flex-col items-center justify-center bg-background p-2 sm:p-4">
      <div className="h-full w-full max-w-[1280px] mx-auto">
        <WebviewFrame url="https://nikhildath.github.io/aquaclima" />
      </div>
    </main>
  );
}
