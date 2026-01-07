import { useState, useEffect } from "react";
import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Loader2, Sparkles, Image as ImageIcon, Video, Wand2, RefreshCw, Box, Hexagon, Zap, Triangle } from "lucide-react";
import { MODELS, MOCK_JOBS, type Model, type Job } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function Workbench() {
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [inputType, setInputType] = useState<"text" | "image">("text");
  const [selectedModelId, setSelectedModelId] = useState<string>("");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [guidanceScale, setGuidanceScale] = useState([7.5]);
  const { toast } = useToast();

  const filteredModels = MODELS.filter(m => m.type === activeTab);
  
  // Auto-select first model when tab changes
  useEffect(() => {
    const firstModel = MODELS.find(m => m.type === activeTab);
    if (firstModel) setSelectedModelId(firstModel.id);
  }, [activeTab]);

  const selectedModel = MODELS.find(m => m.id === selectedModelId);

  const handleGenerate = () => {
    if (!prompt) return;

    setIsGenerating(true);
    
    // Simulate generation
    setTimeout(() => {
      const newJob: Job = {
        id: `job-${Date.now()}`,
        modelId: selectedModelId,
        prompt,
        status: "succeeded", // Instant success for demo
        resultUrl: activeTab === 'image' 
          ? "https://images.unsplash.com/photo-1620641788421-7f1c918e7c1c?q=80&w=2832&auto=format&fit=crop"
          : "https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4",
        type: activeTab,
        timestamp: Date.now(),
        cost: selectedModel?.cost || 10
      };

      setJobs([newJob, ...jobs]);
      setIsGenerating(false);
      toast({
        title: "Generation Complete",
        description: `Your ${activeTab} has been generated successfully.`,
      });
    }, 2000);
  };

  return (
    <Layout>
      <div className="flex flex-col h-full bg-background">
        {/* Input Header Area - Dark Card Style */}
        <div className="w-full p-4 md:p-6 shrink-0 flex flex-col gap-6 z-10">
           
           <div className="w-full max-w-6xl mx-auto bg-card rounded-xl border border-border/50 p-4 md:p-6 shadow-xl relative overflow-hidden group">
              {/* Subtle gradient glow effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
              
              <div className="flex flex-col gap-4 md:gap-6">
                
                {/* Prompt Area - Large & Central */}
                <div className="relative group flex flex-col">
                   <div className="relative md:absolute md:top-4 md:left-4 z-10 flex flex-wrap items-center gap-2 mb-2 md:mb-0">
                     <div className="bg-black/20 p-1 rounded-lg inline-flex backdrop-blur-sm">
                      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "image" | "video")} className="w-auto">
                        <TabsList className="bg-transparent h-7 p-0 gap-1">
                          <TabsTrigger value="image" className="px-2 h-7 data-[state=active]:bg-white/10 data-[state=active]:text-foreground text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground">
                            <ImageIcon className="w-4 h-4" />
                          </TabsTrigger>
                          <TabsTrigger value="video" className="px-2 h-7 data-[state=active]:bg-white/10 data-[state=active]:text-foreground text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground">
                            <Video className="w-4 h-4" />
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                     </div>
                     
                     <div className="flex items-center gap-1 bg-black/20 p-1 rounded-lg backdrop-blur-sm">
                        <button 
                          onClick={() => setInputType("text")}
                          className={cn(
                            "px-3 py-1 rounded-md text-xs font-medium transition-all",
                            inputType === "text" 
                              ? "bg-white/10 text-foreground shadow-sm" 
                              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                          )}
                        >
                          Text to {activeTab === "image" ? "Image" : "Video"}
                        </button>
                        <button 
                          onClick={() => setInputType("image")}
                          className={cn(
                            "px-3 py-1 rounded-md text-xs font-medium transition-all",
                            inputType === "image" 
                              ? "bg-white/10 text-foreground shadow-sm" 
                              : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                          )}
                        >
                          Image to {activeTab === "image" ? "Image" : "Video"}
                        </button>
                     </div>
                   </div>

                   <Textarea 
                      placeholder={activeTab === 'image' 
                        ? "Describe the image you want to create..." 
                        : "Describe the video motion and scene..."}
                      className="min-h-[120px] md:min-h-[200px] resize-none font-mono text-base bg-transparent border-none focus:ring-0 shadow-none transition-all placeholder:text-muted-foreground/40 rounded-none p-2 md:p-4 pt-4 md:pt-16"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-muted-foreground/30 pointer-events-none hidden md:block">
                      {prompt.length} chars
                    </div>
                </div>

                {/* Controls Bar */}
                <div className="flex flex-col md:flex-row items-center gap-3 px-0 md:px-2 pb-2">
                  
                  {/* Model Selector Pill */}
                  <Select value={selectedModelId} onValueChange={setSelectedModelId}>
                    <SelectTrigger className="w-full md:w-[280px] h-auto min-h-[3rem] py-2 bg-transparent border md:border-none border-border/50 rounded-lg hover:bg-white/5 transition-colors focus:ring-0 shadow-none text-muted-foreground hover:text-foreground">
                       {selectedModel ? (
                         <div className="flex items-start gap-3 w-full text-left">
                           <div className="mt-0.5 shrink-0 bg-muted/20 p-1.5 rounded-md">
                             {selectedModel.provider === 'openai' ? <Hexagon className="w-4 h-4 text-green-400" /> : 
                              selectedModel.provider === 'replicate' ? <Box className="w-4 h-4 text-blue-400" /> :
                              <Zap className="w-4 h-4 text-yellow-400" />}
                           </div>
                           <div className="flex flex-col gap-0.5 overflow-hidden">
                             <span className="font-bold text-foreground text-sm leading-none">{selectedModel.name}</span>
                             <span className="text-[10px] text-muted-foreground line-clamp-2 leading-tight text-wrap">{selectedModel.description}</span>
                           </div>
                         </div>
                       ) : (
                          <SelectValue placeholder="Select Model" />
                       )}
                    </SelectTrigger>
                    <SelectContent className="w-[350px] p-0" align="start">
                      {filteredModels.map(model => (
                        <SelectItem key={model.id} value={model.id} className="py-3 px-3 cursor-pointer focus:bg-accent/50">
                          <div className="flex items-start gap-3 w-full">
                            {/* Logo Icon */}
                            <div className="mt-1 shrink-0 bg-muted/20 p-2 rounded-md">
                              {model.provider === 'openai' ? <Hexagon className="w-5 h-5 text-green-400" /> : 
                               model.provider === 'replicate' ? <Box className="w-5 h-5 text-blue-400" /> :
                               <Zap className="w-5 h-5 text-yellow-400" />}
                            </div>
                            
                            {/* 3-Line Layout */}
                            <div className="flex flex-col gap-1 text-left w-full overflow-hidden">
                              {/* Line 1: Name (Prominent) */}
                              <span className="text-base font-bold text-foreground leading-none">
                                {model.name}
                              </span>
                              
                              {/* Line 2: Description (Expanded to 2 lines) */}
                              <span className="text-xs text-muted-foreground line-clamp-2">
                                {model.description}
                              </span>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Settings Pills */}
                  <div className="grid grid-cols-2 md:flex items-center gap-2 w-full md:w-auto">
                    <Select defaultValue="1:1">
                      <SelectTrigger className="w-full md:w-[90px] h-9 bg-transparent border md:border-none border-border/50 rounded-lg hover:bg-white/5 transition-colors focus:ring-0 shadow-none text-muted-foreground hover:text-foreground px-2">
                        <SelectValue placeholder="Ratio" />
                      </SelectTrigger>
                      <SelectContent className="min-w-[90px] w-[90px]">
                        <SelectItem value="1:1" className="cursor-pointer">
                           <div className="flex items-center gap-2">
                             <div className="w-4 h-4 border-2 border-current rounded-sm" />
                             <span>1:1</span>
                           </div>
                        </SelectItem>
                        <SelectItem value="2:3" className="cursor-pointer">
                           <div className="flex items-center gap-2">
                             <div className="w-3 h-4 border-2 border-current rounded-sm" />
                             <span>{activeTab === 'video' ? '9:16' : '2:3'}</span>
                           </div>
                        </SelectItem>
                        <SelectItem value="3:2" className="cursor-pointer">
                           <div className="flex items-center gap-2">
                             <div className="w-4 h-3 border-2 border-current rounded-sm" />
                             <span>{activeTab === 'video' ? '16:9' : '3:2'}</span>
                           </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    {activeTab === 'image' && (
                       <Select defaultValue="30">
                         <SelectTrigger className="w-full md:w-[100px] h-9 bg-transparent border md:border-none border-border/50 rounded-lg hover:bg-white/5 transition-colors focus:ring-0 shadow-none text-muted-foreground hover:text-foreground">
                           <SelectValue placeholder="Quality" />
                         </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="20">Fast (20)</SelectItem>
                           <SelectItem value="30">Balanced (30)</SelectItem>
                           <SelectItem value="50">High (50)</SelectItem>
                         </SelectContent>
                       </Select>
                    )}
                  </div>

                  <div className="hidden md:block flex-1" />

                  {/* Generate Button - Bright & Prominent */}
                  <Button 
                    className="w-full md:w-auto h-10 px-8 bg-[#FCD535] hover:bg-[#FCD535]/90 text-black font-bold text-sm shadow-[0_0_20px_-5px_rgba(252,213,53,0.3)] transition-all active:scale-95 rounded-lg" 
                    disabled={isGenerating || !prompt}
                    onClick={handleGenerate}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        Generate <span className="ml-1 opacity-70 font-normal">{selectedModel?.cost || 0}</span> <Sparkles className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>

              </div>
           </div>
        </div>

        {/* Gallery / Results Area */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto">
           <div className="max-w-6xl mx-auto">
             <div className="flex items-center justify-between mb-8">
               <h2 className="text-2xl font-display font-semibold">Your Session</h2>
               <Button variant="outline" size="sm" onClick={() => setJobs(MOCK_JOBS)}>
                 <RefreshCw className="mr-2 h-4 w-4" />
                 Refresh Gallery
               </Button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {isGenerating && (
                 <Card className="border-primary/50 border-dashed bg-primary/5 animate-pulse h-full min-h-[300px] flex items-center justify-center">
                   <div className="flex flex-col items-center gap-3">
                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
                     <p className="text-sm font-medium text-primary">Creating masterpiece...</p>
                   </div>
                 </Card>
               )}
               
               {jobs.map((job) => (
                 <Card key={job.id} className="group overflow-hidden border-border bg-card/50 hover:border-primary/50 transition-colors">
                   <CardContent className="p-0 relative aspect-square sm:aspect-[4/3]">
                     {job.status === 'running' ? (
                       <div className="w-full h-full flex items-center justify-center bg-muted/50">
                         <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                       </div>
                     ) : job.type === 'video' ? (
                       <video 
                         src={job.resultUrl} 
                         className="w-full h-full object-cover"
                         controls
                         muted
                         loop
                       />
                     ) : (
                       <img 
                         src={job.resultUrl} 
                         alt={job.prompt}
                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                       />
                     )}
                     
                     <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                       <p className="text-white text-xs line-clamp-2 font-medium mb-2">{job.prompt}</p>
                       <div className="flex items-center justify-between">
                         <span className="text-[10px] text-white/70 uppercase tracking-wider bg-white/10 px-2 py-0.5 rounded">
                           {MODELS.find(m => m.id === job.modelId)?.name || 'Unknown'}
                         </span>
                         <Button size="icon" variant="ghost" className="h-6 w-6 text-white hover:text-white hover:bg-white/20">
                            <Sparkles className="h-3 w-3" />
                         </Button>
                       </div>
                     </div>
                   </CardContent>
                 </Card>
               ))}
             </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
