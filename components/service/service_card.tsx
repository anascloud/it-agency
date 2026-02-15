import Link from 'next/link';

function ServiceCard({ props }: any) {
  const { service, onServiceClick } = props;

  return (
    <div className="service-card" onClick={() => onServiceClick(service)}>
      <div className="service-card__name">
        <Link href={`/service/${service.id}`}>
          {service.id} {service.title}
        </Link>
      </div>
    </div>
  );
}

export default ServiceCard;
