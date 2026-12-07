
import Students from '@/components/Students'
import Users from '@/hooks/Users'

const Service = () => {
    return (
        <main className="content-page">
            <section className="page-heading">
                <h1>Our Services</h1>
                <p>Explore the services available on our website.</p>
            </section>

            <div className="about-card">
                <h2>Student Information</h2>
                <Students name="user" age={20} />
            </div>

            <div className="about-card">
                <Users />
            </div>
        </main>
    )
}

export default Service
