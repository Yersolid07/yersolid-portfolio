"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as tf from "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import { Camera, StopCircle, Loader2, Sparkles } from "lucide-react";

export default function Lab() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [detections, setDetections] = useState<string[]>([]);

  // Load the model on mount
  useEffect(() => {
    async function loadModel() {
      try {
        console.log("Loading TensorFlow...");
        await tf.ready();
        console.log("Loading COCO-SSD model...");
        const loadedModel = await cocoSsd.load();
        setModel(loadedModel);
        console.log("Model loaded successfully");
      } catch (err) {
        console.error("Failed to load model", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadModel();
  }, []);

  const startStream = async () => {
    setIsStarting(true);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsStreaming(true);
          setIsStarting(false);
          predictInternal();
        }
      } catch (err) {
        setIsStarting(false);
        alert("Camera access denied or not available. Please ensure you have a camera and have granted permission.");
      }
    } else {
      setIsStarting(false);
      alert("Your browser doesn't support camera access.");
    }
  };

  const stopStream = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      setIsStreaming(false);
      setDetections([]);
    }
  };

  const predictInternal = async () => {
    if (!model || !videoRef.current || !isStreaming) return;

    const predictions = await model.detect(videoRef.current);
    drawPredictions(predictions);
    
    // Update detection list (unique items only)
    const currentItems = Array.from(new Set(predictions.map(p => p.class)));
    if (currentItems.length > 0) {
      setDetections(prev => Array.from(new Set([...prev, ...currentItems])).slice(-5));
    }

    if (isStreaming) {
      requestAnimationFrame(predictInternal);
    }
  };

  const drawPredictions = (predictions: cocoSsd.DetectedObject[]) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !canvasRef.current || !videoRef.current) return;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    predictions.forEach((prediction) => {
      const [x, y, width, height] = prediction.bbox;
      
      // Draw bounding box
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, width, height);

      // Draw label background
      ctx.fillStyle = "#a855f7";
      const textWidth = ctx.measureText(prediction.class).width;
      ctx.fillRect(x, y - 25, textWidth + 10, 25);

      // Draw text
      ctx.fillStyle = "#ffffff";
      ctx.font = "16px Inter";
      ctx.fillText(
        `${prediction.class} (${Math.round(prediction.score * 100)}%)`,
        x + 5,
        y - 7
      );
    });
  };

  return (
    <section id="lab" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            Interactive AI Lab
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            The ML <span className="text-gradient">Playground</span>
          </h2>
          <p className="max-w-2xl text-muted-foreground">
            Experience real-time Computer Vision directly in your browser. 
            This lab uses TensorFlow.js and COCO-SSD to identify objects via your webcam.
          </p>
        </div>

        <div className="max-w-4xl mx-auto glass rounded-[2rem] p-4 md:p-8 relative">
          <div className="aspect-video bg-black/40 rounded-2xl overflow-hidden relative border border-white/5">
            {isLoading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <Loader2 className="animate-spin text-primary" size={48} />
                <p className="text-muted-foreground animate-pulse">Initializing AI Brain...</p>
              </div>
            ) : !isStreaming ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Camera size={40} />
                </div>
                <h3 className="text-2xl font-bold">Ready to see through AI eyes?</h3>
                <p className="text-muted-foreground max-w-sm">
                  Click the button below to start your webcam and activate the object detection model.
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startStream();
                  }}
                  disabled={isStarting}
                  className="relative z-50 px-8 py-4 rounded-full bg-primary text-white font-black hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-wait transition-all shadow-lg shadow-primary/25 cursor-pointer flex items-center gap-2"
                >
                  {isStarting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Waking up AI...
                    </>
                  ) : (
                    "Launch AI Vision"
                  )}
                </button>
              </div>
            ) : null}

            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover transition-opacity duration-500 ${isStreaming ? "opacity-100" : "opacity-0"}`}
              onLoadedMetadata={() => {
                if (canvasRef.current && videoRef.current) {
                  canvasRef.current.width = videoRef.current.videoWidth;
                  canvasRef.current.height = videoRef.current.videoHeight;
                }
              }}
            />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
            />
            
            {isStreaming && (
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="flex flex-col gap-2">
                  <AnimatePresence>
                    {detections.map((item, idx) => (
                      <motion.div
                        key={`${item}-${idx}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="px-3 py-1 rounded-md glass-dark text-xs font-mono text-primary border-l-2 border-primary"
                      >
                        DETECTED: {item.toUpperCase()}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <button
                  onClick={stopStream}
                  className="p-4 rounded-full bg-destructive/80 text-white hover:bg-destructive transition-all"
                >
                  <StopCircle size={24} />
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="glass p-6 rounded-2xl border-white/5">
              <h4 className="font-bold text-primary mb-2">Real-time Inference</h4>
              <p className="text-muted-foreground">Running 100% on your device via TensorFlow.js. No data leaves your computer.</p>
            </div>
            <div className="glass p-6 rounded-2xl border-white/5">
              <h4 className="font-bold text-primary mb-2">COCO-SSD Model</h4>
              <p className="text-muted-foreground">Pre-trained model capable of detecting 80+ classes of everyday objects.</p>
            </div>
            <div className="glass p-6 rounded-2xl border-white/5">
              <h4 className="font-bold text-primary mb-2">In-Browser GPU</h4>
              <p className="text-muted-foreground">Leverages WebGL/WebGPU for hardware-accelerated machine learning performance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
