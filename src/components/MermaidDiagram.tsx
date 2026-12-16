import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import mermaid from "mermaid";
import { Network, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@heroui/react";

interface MermaidDiagramModalProps {
  chart: string;
  buttonLabel: string;
  title: string;
}

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "loose",
  theme: "base",
  fontFamily: "Inter, system-ui, sans-serif",
  themeVariables: {
    darkMode: true,
    fontSize: "16px",
    background: "#07070a",
    primaryColor: "#14141d",
    primaryTextColor: "#f4f4f6",
    primaryBorderColor: "#ff2a2a",
    lineColor: "#ff2a2a",
    secondaryColor: "#0e0e15",
    tertiaryColor: "#0a0a0f",
    clusterBkg: "#0b0b11",
    clusterBorder: "#323244",
    edgeLabelBackground: "#07070a",
    nodeTextColor: "#ffffff",
  },
  flowchart: {
    curve: "basis",
    padding: 18,
    nodeSpacing: 35,
    rankSpacing: 55,
    htmlLabels: true,
  },
});

export function MermaidDiagramModal({
  chart,
  buttonLabel,
  title,
}: MermaidDiagramModalProps) {
  const uniqueId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(1.15);

  useEffect(() => {
    let active = true;

    async function renderChart() {
      try {
        const { svg: renderedSvg } = await mermaid.render(
          `mermaid-${uniqueId}`,
          chart
        );
        if (active) {
          setSvg(renderedSvg);
        }
      } catch (err) {
        console.error("Error rendering Mermaid diagram:", err);
      }
    }

    renderChart();
    return () => {
      active = false;
    };
  }, [chart, uniqueId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(z + 0.25, 3));
      if (e.key === "-") setZoom((z) => Math.max(z - 0.25, 0.6));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const openModal = () => {
    setZoom(1.15);
    setIsOpen(true);
  };

  return (
    <>
      <Button
        size="md"
        variant="outline"
        onPress={openModal}
        className="border-[#ff2a2a]/50 bg-[#101018] font-semibold text-white transition-all hover:border-[#ff2a2a] hover:bg-[#ff2a2a] hover:text-white hover:shadow-[0_0_24px_rgba(255,42,42,0.35)]"
      >
        <Network className="h-4 w-4 text-[#ff2a2a]" />
        {buttonLabel}
      </Button>

      {isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[9999] flex flex-col bg-[#050508]/95 backdrop-blur-xl"
          >
            {/* Barra superior de controles */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0a10] px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff2a2a]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
                  {title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(z - 0.25, 0.6))}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-white/80 transition-colors hover:border-[#ff2a2a]/60 hover:text-white"
                  aria-label="Alejar"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>

                <span className="min-w-[54px] text-center font-mono text-xs font-bold text-white/80">
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-white/80 transition-colors hover:border-[#ff2a2a]/60 hover:text-white"
                  aria-label="Acercar"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-white/80 transition-colors hover:border-[#ff2a2a]/60 hover:text-white"
                  aria-label="Restablecer zoom"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                <div className="mx-1 h-5 w-px bg-white/10" />

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff2a2a]/50 bg-[#ff2a2a]/15 px-3 py-1.5 font-mono text-xs font-bold text-[#ff5c5c] transition-colors hover:bg-[#ff2a2a] hover:text-white"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                  <span>ESC</span>
                </button>
              </div>
            </div>

            {/* Lienzo de pantalla completa con scroll libre */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 overflow-auto p-6 sm:p-10"
            >
              <div
                style={{
                  width: `${zoom * 100}%`,
                  minWidth: "900px",
                }}
                className="mx-auto transition-all duration-150 [&_svg]:h-auto [&_svg]:w-full"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}