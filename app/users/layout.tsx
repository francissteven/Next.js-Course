export default function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <h1>User Layout</h1>
            <p style={{ color: "red"}}>This is the user layout content.</p>
            {children}
        </div>
    );
}