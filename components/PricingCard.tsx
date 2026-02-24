// components/PricingCard.tsx
import { PricingOption } from "@/data/pricingData";

const MonitorIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a2e5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
);

const KeyIcon = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a2e5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3m-3-3l-2.5-2.5"></path>
    </svg>
);

const CheckIcon = ({ color }: { color: string }) => (
    <div style={{ backgroundColor: color }} className="flex items-center justify-center w-4 h-4 rounded-sm flex-shrink-0">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    </div>
);

export default function PricingCard({ option }: { option: PricingOption }) {
    const isGold = option.accentColor === "gold";
    const headerClass = isGold ? "pricing-header--gold" : "pricing-header--blue";
    const ribbonClass = isGold ? "pricing-ribbon--navy" : "pricing-ribbon--blue";
    const checkColor = isGold ? "#d4a017" : "#3b5998";

    return (
        <div className="pricing-card">
            {/* Header Bar */}
            <div className={`pricing-header ${headerClass}`}>
                <h3 className="pricing-header__tag">{option.tag}</h3>
            </div>

            <div className="pricing-body">
                {/* Left Content */}
                <div className="pricing-left">
                    <div className="pricing-title-row">
                        {option.icon === "monitor" ? <MonitorIcon /> : <KeyIcon />}
                        <h4 className="pricing-title">{option.title}</h4>
                    </div>

                    <ul className="pricing-features">
                        {option.features.map((f) => (
                            <li key={f.id} className="pricing-feature-item">
                                <CheckIcon color={checkColor} />
                                <span dangerouslySetInnerHTML={{ __html: f.text }} />
                            </li>
                        ))}
                    </ul>

                    <div className="pricing-divider" />

                    <div className="pricing-ideal">
                        <div className="pricing-ideal__header">
                            <span className="text-xl">🖋️</span>
                            <span className="pricing-ideal__title">Idéal pour :</span>
                        </div>
                        <ul className="pricing-ideal__list">
                            {option.idealItems.map((item) => (
                                <li key={item.id} className="pricing-ideal__item">
                                    <div className="text-[#e67e22] font-bold">✔</div>
                                    {item.text}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Right Price Section */}
                <div className="pricing-righ">

  {/* Price Ribbon */}
  <div className={`pricing-ribbon ${ribbonClass}`}>
                        <span className="pricing-ribbon__price">{option.price}</span>
                        <span className="pricing-ribbon__currency">€</span>
                        <span className="pricing-ribbon__ht">HT</span>
                    </div>

                    <div className="pricing-discount-banner">
                        {option.discountLabel}
                    </div>

                    <div className="pricing-right-body">
                        <p className="pricing-tva-label">{option.rightPanel.label}</p>
                        <p className="pricing-tva-desc">{option.rightPanel.desc}</p>

                        <div className="pricing-tva-features">
                            {option.rightPanel.features.map((feat, i) => (
                                <div key={i} className="pricing-tva-feature">
                                    <span style={{ color: checkColor }}>✔</span> {feat.text}
                                </div>
                            ))}
                        </div>

                        <div className="pricing-right-divider" />

                        <div className="pricing-final-price">
                            {option.secondaryPrice}
                        </div>
                        <div className="pricing-discount-note">
                            {option.secondaryNote}
                        </div>

                        {/* CTA Button */}
                        <a href="#" className="pricing-cta">
                            {option.ctaLabel}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}