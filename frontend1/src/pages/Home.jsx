
import { Button } from '@/components/ui/button'

const Home = () => {
    return (
        <div className="text-center mt-8">
            <h1 className="text-5xl font-normal mb-6">Home Page</h1>

            <p className="text-xl mb-6">Welcome Srihaa</p>
            <p className="text-sm text-gray-500 mb-4">Age: 18</p>
            <p className="text-sm text-gray-500 mb-4">Students</p>

            <h2 className="text-xl font-medium mb-5">Heading</h2>
            <p className="text-base mb-4">
                I am Srihaa and age is 18
            </p>

            <div className="flex flex-col items-center gap-3">
                <Button variant="default">Default</Button>
                <Button variant="destructive">Delete</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button>Click Me</Button>
            </div>
        </div>
    )
}

export default Home
