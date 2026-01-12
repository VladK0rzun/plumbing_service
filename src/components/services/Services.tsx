import "./Services.css";
import ServiceItem from '../services/ServiceItem';

export default function Services() {
    return (
        <section className="services" id="services">
            <div className="servicesContainer">
                <ServiceItem title="Emergency Repairs" icon="wrench" />
                <ServiceItem title="Drain Cleaning" icon="shower" />
                <ServiceItem title="Water Heaters" icon="heater" />
                <ServiceItem title="Leak Detection & More" icon="leak" />
            </div>
        </section>
    );
}