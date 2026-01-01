import { Button } from "@/components/ui/button";
import { Box, Github, Sparkles, Layers } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card flex flex-col">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="font-bold text-2xl tracking-tighter bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent flex items-center gap-2">
            <Box className="w-6 h-6 text-primary" />
            XR4.me
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2">
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </Button>
            <Button onClick={() => window.location.href = '/api/login'} className="gap-2">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary">
              <Sparkles className="w-4 h-4" />
              Build 3D Scenes in Your Browser
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter">
              Create Immersive
              <br />
              <span className="bg-gradient-to-r from-primary via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                3D Experiences
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A powerful 3D scene builder that runs entirely in your browser. 
              Create, transform, and save your 3D worlds with ease.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="gap-2 text-lg px-8"
              onClick={() => window.location.href = '/api/login'}
            >
              <Box className="w-5 h-5" />
              Start Building
            </Button>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 text-left">
            <div className="p-6 rounded-lg border bg-card/50 backdrop-blur-sm space-y-2">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Box className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Primitive Objects</h3>
              <p className="text-sm text-muted-foreground">
                Add boxes, spheres, and planes with a single click. Full transform controls included.
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card/50 backdrop-blur-sm space-y-2">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Layers className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">GLTF Support</h3>
              <p className="text-sm text-muted-foreground">
                Drag and drop your own 3D models. Supports GLB and GLTF formats.
              </p>
            </div>

            <div className="p-6 rounded-lg border bg-card/50 backdrop-blur-sm space-y-2">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Cloud Storage</h3>
              <p className="text-sm text-muted-foreground">
                Save your scenes to the cloud and access them from anywhere.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        <p>Built with Three.js, React Three Fiber, and Replit</p>
      </footer>
    </div>
  );
}
