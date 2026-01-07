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
import { Loader2, Sparkles, Image as ImageIcon, Video, Wand2, RefreshCw } from "lucide-react";
import { MODELS, MOCK_JOBS, type Model, type Job } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function Workbench() {
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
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
      <div className="flex flex-col h-full">
        {/* Input Header Area */}
        <div className="w-full border-b border-sidebar-border bg-card/30 p-6 shrink-0 flex flex-col gap-6 shadow-sm z-10">
          
          {/* Top Row: Mode & Model & Settings */}
          <div className="flex items-start justify-between gap-8">
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex items-center gap-6">
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "image" | "video")} className="w-auto">
                  <TabsList>
                    <TabsTrigger value="image" className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4" /> Text to Image
                    </TabsTrigger>
                    <TabsTrigger value="video" className="flex items-center gap-2">
                      <Video className="w-4 h-4" /> Text to Video
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="h-8 w-px bg-border" />

                <div className="flex items-center gap-3 flex-1 max-w-md">
                   <Label className="shrink-0">Model</Label>
                   <Select value={selectedModelId} onValueChange={setSelectedModelId}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a model" />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredModels.map(model => (
                        <SelectItem key={model.id} value={model.id}>
                          <div className="flex items-center justify-between w-full min-w-[200px]">
                            <span>{model.name}</span>
                            <span className="text-xs text-muted-foreground ml-2">{model.cost} credits</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Prompt Area - Wide */}
              <div className="flex gap-4">
                 <div className="flex-1 space-y-2">
                    <Textarea 
                      placeholder={activeTab === 'image' 
                        ? "Describe the image you want to create..." 
                        : "Describe the video motion and scene..."}
                      className="h-24 resize-none font-mono text-sm bg-background/50 focus:ring-primary/50"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                    />
                    <Input 
                      placeholder="Negative prompt (what to exclude)..." 
                      className="font-mono text-sm bg-background/50 border-transparent focus:border-input hover:border-input transition-colors h-9"
                    />
                 </div>
                 
                 <div className="w-[200px] flex flex-col gap-2 shrink-0">
                    <Button 
                      className="w-full h-full text-base font-semibold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all active:scale-[0.98]" 
                      disabled={isGenerating || !prompt}
                      onClick={handleGenerate}
                    >
                      {isGenerating ? (
                        <div className="flex flex-col items-center gap-1">
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span className="text-xs font-normal">Generating...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1">
                          <Sparkles className="h-5 w-5" />
                          <span>Generate</span>
                          <span className="text-[10px] font-normal opacity-80">{selectedModel?.cost || 0} Credits</span>
                        </div>
                      )}
                    </Button>
                 </div>
              </div>
            </div>

            {/* Right Side Settings */}
            <div className="w-[300px] shrink-0 space-y-5 pt-1">
               {activeTab === 'image' && (
                 <>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <Label className="text-xs text-muted-foreground uppercase tracking-wider">Aspect Ratio</Label>
                       <Select defaultValue="1:1">
                         <SelectTrigger>
                           <SelectValue />
                         </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="1:1">1:1 Square</SelectItem>
                           <SelectItem value="16:9">16:9 Landscape</SelectItem>
                           <SelectItem value="9:16">9:16 Portrait</SelectItem>
                           <SelectItem value="21:9">21:9 Cinematic</SelectItem>
                         </SelectContent>
                       </Select>
                     </div>
                     <div className="space-y-2">
                       <Label className="text-xs text-muted-foreground uppercase tracking-wider">Steps</Label>
                       <Select defaultValue="30">
                         <SelectTrigger>
                           <SelectValue />
                         </SelectTrigger>
                         <SelectContent>
                           <SelectItem value="20">20 (Fast)</SelectItem>
                           <SelectItem value="30">30 (Balanced)</SelectItem>
                           <SelectItem value="50">50 (High Quality)</SelectItem>
                         </SelectContent>
                       </Select>
                     </div>
                   </div>

                   <div className="space-y-3">
                     <div className="flex items-center justify-between">
                       <Label className="text-xs text-muted-foreground uppercase tracking-wider">Guidance Scale</Label>
                       <span className="text-xs font-mono">{guidanceScale[0]}</span>
                     </div>
                     <Slider 
                       value={guidanceScale} 
                       onValueChange={setGuidanceScale} 
                       max={20} 
                       step={0.5} 
                       className="py-1"
                     />
                   </div>
                 </>
              )}
            </div>
          </div>
        </div>

        {/* Gallery / Results Area */}
        <div className="flex-1 p-8 bg-background overflow-y-auto">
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
