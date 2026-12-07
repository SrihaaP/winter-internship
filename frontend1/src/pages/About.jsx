
import Parent from '@/components/Parent'
import Count from '@/hooks/Count'
import { StudentContext } from '@/StudentContext'

const About = () => {
    const StudentName = "Student"

    return (
        <main className="content-page">
            <section className="page-heading">
                <h1>About Us</h1>
                <p>Learn more about our website and features.</p>
            </section>

            <div className="about-card">
                <StudentContext.Provider value={StudentName}>
                    <Parent />
                </StudentContext.Provider>
            </div>

            <div className="about-card">
                <h2>Counter</h2>
                <Count />
            </div>
        </main>
    )
}

export default About
