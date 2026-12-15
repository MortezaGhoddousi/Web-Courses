import Image from "next/image";


function LoginPage() {
    return (
        <form>
            <Image src="/1_MbY7-ljJ-ebBrNijzruL4w.webp" alt="Logo" width={400} height={400} />
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required />
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" required />
            <button type="submit">Login</button>
        </form>
    );
}

export default LoginPage;
