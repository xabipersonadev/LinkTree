export default function ErrorMessage({ children } : { children: React.ReactNode }) {
    return (
        <p className="text-red-500 bg-red-50 p-3">{children}</p>
    )
}