import { useState, useRef, useEffect } from 'react';
import { Camera } from 'lucide-react';
import supabase from './supabaseClient';

const CANVAS_SIZE = 280; // Visible canvas size (will be scaled down to 28x28 for saving)
const ACTUAL_SIZE = 28; // Actual data size for neural network
const SHAPES = ['Cuadrado', 'Triangulo', 'X', 'Circulo', 'Estrella', 'Rectangulo', 'Semicirculo','Rombo'];

export default function DrawingApp() {
  const [selectedShape, setSelectedShape] = useState(SHAPES[0]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [savedDrawings, setSavedDrawings] = useState({
    Cuadrado: 0,
    Triangulo: 0,
    X: 0,
    Circulo: 0,
    Estrella: 0,
    Rectangulo: 0,
    Semicirculo: 0,
    Rombo: 0
  });
  
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  
  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 12; // Thicker lines for better recognition
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'black';
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctxRef.current = ctx;
  }, []);
  
  // Start drawing
  const startDrawing = (e) => {
    const { offsetX, offsetY } = getCoordinates(e);
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };
  
  // Draw
  const draw = (e) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = getCoordinates(e);
    ctxRef.current.lineTo(offsetX, offsetY);
    ctxRef.current.stroke();
  };
  
  // Stop drawing
  const stopDrawing = () => {
    ctxRef.current.closePath();
    setIsDrawing(false);
  };
  
  // Get coordinates (handles both mouse and touch events)
  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    if (e.type.includes('touch')) {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      return {
        offsetX: touch.clientX - rect.left,
        offsetY: touch.clientY - rect.top
      };
    }
    return { offsetX: e.nativeEvent.offsetX, offsetY: e.nativeEvent.offsetY };
  };
  
  // Clear canvas
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setMessage('');
  };
  
  // Save drawing
  const saveDrawing = async () => {
    setIsUploading(true);
    setMessage('Guardando...');
    
    try {
      // Downscale to 28x28
      const tempCanvas = document.createElement('canvas');
      tempCanvas.width = ACTUAL_SIZE;
      tempCanvas.height = ACTUAL_SIZE;
      const tempCtx = tempCanvas.getContext('2d');
      tempCtx.drawImage(canvasRef.current, 0, 0, CANVAS_SIZE, CANVAS_SIZE, 0, 0, ACTUAL_SIZE, ACTUAL_SIZE);
      
      // Convert canvas to Blob
      const blob = await new Promise(resolve => tempCanvas.toBlob(resolve, 'image/png'));
      
      // Generate unique filename
      const fileName = `${selectedShape}/${Date.now()}_${Math.random().toString(36).substr(2, 9)}.png`;
      
      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from('drawings')
        .upload(fileName, blob, {
          contentType: 'image/png',
          cacheControl: '3600'
        });
      
      if (error) {
        console.error('Error al subir:', error);
        setMessage(`❌ Error: ${error.message}`);
        setIsUploading(false);
        return;
      }
      
      // Update local counter
      setSavedDrawings(prev => ({
        ...prev,
        [selectedShape]: prev[selectedShape] + 1
      }));
      
      setMessage(`✅ ¡Dibujo de ${selectedShape} guardado en Supabase! (${ACTUAL_SIZE}x${ACTUAL_SIZE}px)`);
      
      // Clear canvas after successful save
      setTimeout(() => {
        clearCanvas();
      }, 1500);
      
    } catch (err) {
      console.error('Error inesperado:', err);
      setMessage(`❌ Error inesperado: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };
  
  // Visualize saved data
  const renderImagePreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    
    // Create a small 28x28 preview
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = ACTUAL_SIZE;
    tempCanvas.height = ACTUAL_SIZE;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(canvas, 0, 0, CANVAS_SIZE, CANVAS_SIZE, 0, 0, ACTUAL_SIZE, ACTUAL_SIZE);
    
    return (
      <div className="flex flex-col items-center mt-4">
        <h3 className="text-sm font-semibold mb-2">Vista previa (28x28)</h3>
        <div className="border border-gray-400 image-preview">
          <img 
            src={tempCanvas.toDataURL('image/png')} 
            alt="Preview 28x28" 
            className="w-28 h-28"
            style={{ 
              imageRendering: 'pixelated', 
              width: '112px', 
              height: '112px'
            }} 
          />
        </div>
      </div>
    );
  };
  
  return (
    <div className="flex flex-col items-center p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Dibujador de Figuras para IA
      </h1>
      
      <div className="mb-4">
        <label htmlFor="shape-select" className="mr-2 font-semibold">
          Selecciona una figura:
        </label>
        <select
          id="shape-select"
          value={selectedShape}
          onChange={(e) => setSelectedShape(e.target.value)}
          className="shape-dropdown"
        >
          {SHAPES.map(shape => (
            <option key={shape} value={shape}>
              {shape}
            </option>
          ))}
        </select>
      </div>
      
      <div className="flex flex-wrap gap-8">
        <div className="flex flex-col items-center">
          <div className="mb-2 text-center">
            <span className="font-bold">Dibujando: {selectedShape}</span>
          </div>
          
          <div className="relative border-2 border-gray-400 canvas-container">
            <canvas
              ref={canvasRef}
              className="bg-white touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              style={{ width: `${CANVAS_SIZE}px`, height: `${CANVAS_SIZE}px` }}
            ></canvas>
          </div>
          
          <div className="flex gap-2 mt-3">
            <button 
              onClick={clearCanvas}
              className="btn-clear"
              disabled={isUploading}
            >
              Limpiar
            </button>
            <button 
              onClick={saveDrawing}
              className="btn-save"
              disabled={isUploading}
            >
              <Camera size={18} />
              {isUploading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
          
          {message && (
            <div className="mt-3 text-green-600 font-medium">
              {message}
            </div>
          )}
        </div>
        
        <div className="flex flex-col">
          {renderImagePreview()}
          
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Dibujos guardados</h3>
            <div className="bg-gray-100 p-4 rounded">
              {Object.entries(savedDrawings).map(([shape, count]) => (
                <div key={shape} className="flex justify-between mb-1">
                  <span>{shape}:</span>
                  <span className="font-medium">{count}</span>
                </div>
              ))}
              <div className="mt-2 pt-2 border-t border-gray-300 flex justify-between font-bold">
                <span>Total:</span>
                <span>
                  {Object.values(savedDrawings).reduce((a, b) => a + b, 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}