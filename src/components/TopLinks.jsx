export default function TopLinks() {
    const links = [
        'TRENDING',
        'PODCAST',
        'MOODS AND GENRES',
        'NEW RELEASES',
        'DISCOVER',
    ];

    return (
        <div className="d-none d-md-flex justify-content-around align-items-center mb-4 top-links">
            {links.map((label) => (
                <a key={label} href="#top" onClick={(e) => e.preventDefault()} className="text-decoration-none text-white-50 fw-bold small top-link-item">
                    {label}
                </a>
            ))}
        </div>
    );
}
