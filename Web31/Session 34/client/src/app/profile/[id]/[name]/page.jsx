export default async function UserPage({ params }) {
    const { id, name } = await params;

    return (
        <div>
            <h1>User Profile</h1>

            <p>User ID: {id}</p>

            <p>User Name: {name}</p>
        </div>
    );
}
