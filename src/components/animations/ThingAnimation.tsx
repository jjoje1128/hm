"use client";

import dynamic from "next/dynamic";

const MicrowaveAnim = dynamic(() => import("./MicrowaveAnim"), { ssr: false });
const FridgeAnim = dynamic(() => import("./FridgeAnim"), { ssr: false });
const BatteryAnim = dynamic(() => import("./BatteryAnim"), { ssr: false });
const TransistorAnim = dynamic(() => import("./TransistorAnim"), {
  ssr: false,
});
const TouchscreenAnim = dynamic(() => import("./TouchscreenAnim"), {
  ssr: false,
});
const WingAnim = dynamic(() => import("./WingAnim"), { ssr: false });

const MAP: Record<string, React.ComponentType> = {
  microwave: MicrowaveAnim,
  refrigerator: FridgeAnim,
  "lithium-ion-battery": BatteryAnim,
  transistor: TransistorAnim,
  touchscreen: TouchscreenAnim,
  "airplane-wing": WingAnim,
};

export default function ThingAnimation({ slug }: { slug: string }) {
  const Comp = MAP[slug];
  if (!Comp) {
    return (
      <p className="rounded-2xl bg-slate-100 p-6 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        이 사물의 애니메이션은 준비 중입니다.
      </p>
    );
  }
  return <Comp />;
}
