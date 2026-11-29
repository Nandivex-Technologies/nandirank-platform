import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ExamDeviceGate } from '../../components/attempt/exam-device-gate';

export const metadata: Metadata = {
  title: 'Join an exam',
  description: 'Enter your exam code to join an online exam on NandiRank.',
  alternates: { canonical: '/join/' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <ExamDeviceGate>{children}</ExamDeviceGate>;
}
