import { useEffect, useState } from "react";

interface DecodeTextProps {
  text: string;
  className?: string;
}

const CHARS = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnÑñOoPpQqRrSsTtUuVvWwXxYyZz0123456789¡!¿?";

export function DecodeText({ text, className = "" }: DecodeTextProps) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let isDecoding = true;
    let timeoutId: number;
    let cancelled = false;

    function solve() {
      if (cancelled) return;
      let frame = 0;
      const speed = 40;
      const stepRate = 0.5;

      function tick() {
        if (cancelled) return;
        frame++;
        const count = Math.floor(frame * stepRate);
        let output = "";

        for (let i = 0; i < text.length; i++) {
          if (text[i] === " ") {
            output += " ";
            continue;
          }
          if (isDecoding) {
            output +=
              i < count
                ? text[i]
                : CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            output +=
              i < count
                ? CHARS[Math.floor(Math.random() * CHARS.length)]
                : text[i];
          }
        }

        setDisplayText(output);

        if (count <= text.length) {
          timeoutId = window.setTimeout(tick, speed);
        } else {
          isDecoding = !isDecoding;
          timeoutId = window.setTimeout(solve, isDecoding ? 3000 : 8000);
        }
      }

      tick();
    }

    solve();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [text]);

  return <span className={className}>{displayText}</span>;
}