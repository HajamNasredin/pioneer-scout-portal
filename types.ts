
// Fix: Import React to resolve "Cannot find namespace 'React'" error
import React from 'react';

export enum ViewState {
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  GUIDEBOOK = 'GUIDEBOOK',
  TEMPLATE = 'TEMPLATE',
}

export enum TemplateType {
  PARTNERSHIP = 'PARTNERSHIP',
  ANNOUNCEMENT = 'ANNOUNCEMENT',
  APPRECIATION = 'APPRECIATION',
  DIRECTIVE = 'DIRECTIVE',
  REPORT = 'REPORT',
  REGISTRATION = 'REGISTRATION',
  MEETING_MINUTES = 'MEETING_MINUTES',
  TRAINING_PLAN = 'TRAINING_PLAN',
  TECHNICAL_ACTIVITY = 'TECHNICAL_ACTIVITY',
}

export interface TemplateData {
  id: TemplateType;
  title: string;
  description: string;
  icon: any;
  color: string;
}

export interface GuideSection {
  id: string;
  title: string;
  content: React.ReactNode;
}
