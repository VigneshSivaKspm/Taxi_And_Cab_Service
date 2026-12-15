import React from 'react';
import {
  ArrowRight,
  ArrowLeftRight,
  Route,
  Clock,
  Plane,
  BriefcaseBusiness,
  Users,
  Landmark,
  TrainFront,
  MapPinned,
  CalendarCheck,
  CarFront,
  ReceiptText,
  MapPinHouse,
  Armchair,
  UserRoundCheck,
  Headset,
  Sparkles,
  ShieldCheck,
  Luggage,
  Wrench,
  ClipboardList,
} from 'lucide-react';

const ICON_MAP = {
  ArrowRight,
  ArrowLeftRight,
  Route,
  Clock,
  Plane,
  BriefcaseBusiness,
  Users,
  Landmark,
  TrainFront,
  MapPinned,
  CalendarCheck,
  CarFront,
  ReceiptText,
  MapPinHouse,
  Armchair,
  UserRoundCheck,
  Headset,
  Sparkles,
  ShieldCheck,
  Luggage,
  Wrench,
  ClipboardList,
};

export default function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || Route;
  return <IconComponent className={className} aria-hidden="true" />;
}
