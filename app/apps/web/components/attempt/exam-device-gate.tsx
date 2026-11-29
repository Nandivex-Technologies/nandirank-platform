'use client';

import { EXAM_DESKTOP_MESSAGE, isHandheldExamDevice } from '@parakh/shared';
import { useEffect, useState, type ReactNode } from 'react';
import { Card, Shell } from '../ui';

export function ExamDeviceGate({ children }: { children: ReactNode }) {
  const [handheld, setHandheld] = useState<boolean | null>(null);
  useEffect(() => {
    const { userAgent, maxTouchPoints } = navigator;
    const hints = (
      navigator as Navigator & { userAgentData?: { mobile: boolean; platform: string } }
    ).userAgentData;
    const desktopModeIPad = /\bMacintosh\b/.test(userAgent) && maxTouchPoints > 1;
    setHandheld(
      desktopModeIPad ||
        hints?.platform === 'Android' ||
        isHandheldExamDevice(userAgent, hints?.mobile === true),
    );
  }, []);

  if (handheld === false) return children;
  return (
    <Shell join>
      <Card title={handheld ? 'Desktop or laptop required' : 'Opening your exam'}>
        <p>{handheld ? EXAM_DESKTOP_MESSAGE : 'Please wait a moment.'}</p>
      </Card>
    </Shell>
  );
}
