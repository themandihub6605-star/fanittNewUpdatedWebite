import { lazy, Suspense } from 'react';
import { Hero } from '@/sections/Hero';
import { Roles } from '@/sections/Roles';
import { usePageTitle } from '@/components/usePageTitle';

// Below the first screen — their code loads after the hero is on screen.
const Store = lazy(() => import('@/sections/Store').then((m) => ({ default: m.Store })));
const Campaigns = lazy(() => import('@/sections/Campaigns').then((m) => ({ default: m.Campaigns })));
const Community = lazy(() => import('@/sections/Community').then((m) => ({ default: m.Community })));
const Trust = lazy(() => import('@/sections/Trust').then((m) => ({ default: m.Trust })));
const ScreensStrip = lazy(() => import('@/sections/ScreensStrip').then((m) => ({ default: m.ScreensStrip })));
const HomeFaq = lazy(() => import('@/sections/HomeFaq').then((m) => ({ default: m.HomeFaq })));
const Cta = lazy(() => import('@/sections/Cta').then((m) => ({ default: m.Cta })));

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Roles />
      <Suspense fallback={<div className="min-h-[80vh]" />}>
        <Store />
        <Campaigns />
        <Community />
        <Trust />
        <ScreensStrip />
        <HomeFaq />
        <Cta />
      </Suspense>
    </>
  );
}
