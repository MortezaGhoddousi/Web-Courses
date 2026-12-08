export default async function DocsPage({ params }) {
    const { slug } = await params;

    return (
        <div>
            <h1>Documentation</h1>

            <p>Current path: {slug.join(" / ")}</p>

            <ul>
                {slug.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
