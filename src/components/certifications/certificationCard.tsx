import { Certification } from "@/types";

export default function CertificationCard({ item }: { item: Certification }) {
  return (
    <div className="course">
      {item.icon}
      <div>
        {item.title}
        <small>
          {item.subtitle} · {item.date}
        </small>
      </div>
    </div>
  );
}
