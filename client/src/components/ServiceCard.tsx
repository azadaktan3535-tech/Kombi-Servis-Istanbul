import { Link } from "wouter";
import { Wrench, Settings, Package, Droplets, Thermometer, Shield, Zap, ClipboardCheck, ArrowRight } from "lucide-react";
import { Service } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench,
  Settings,
  Package,
  Droplets,
  Thermometer,
  Shield,
  Zap,
  ClipboardCheck
};

interface Props {
  service: Service;
  compact?: boolean;
}

export default function ServiceCard({ service, compact = false }: Props) {
  const Icon = iconMap[service.icon] || Wrench;

  return (
    <Link href={`/hizmet/${service.slug}`} data-testid={`card-service-${service.slug}`}>
      <div className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-orange-300 hover:shadow-lg transition-all duration-200 cursor-pointer h-full flex flex-col">
        <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors duration-200">
          <Icon className="w-6 h-6 text-orange-500 group-hover:text-white transition-colors duration-200" />
        </div>
        <h3 className="font-bold text-gray-900 text-lg mb-2">{service.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.shortDesc}</p>
        {!compact && (
          <div className="mt-4 flex items-center gap-1 text-orange-500 text-sm font-medium">
            <span>Detaylı Bilgi</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        )}
      </div>
    </Link>
  );
}
