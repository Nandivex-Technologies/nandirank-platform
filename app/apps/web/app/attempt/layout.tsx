import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ExamDeviceGate } from '../../components/attempt/exam-device-gate';

export const metadata: Metadata = {
  title: 'Exam',
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <ExamDeviceGate>{children}</ExamDeviceGate>;
}
