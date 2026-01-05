import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { UserAnswers } from './types';
import { downloadImage, clearAnswers } from './utils';

interface CardPreviewProps {
  answers: UserAnswers;
  onEdit: () => void;
  onMakeAnother: () => void;
}

export default function CardPreview({ answers, onEdit, onMakeAnother }: CardPreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const hiddenCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Small delay to ensure card is rendered
    const timer = setTimeout(() => setIsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = async () => {
    if (!hiddenCardRef.current) return;

    setIsGenerating(true);
    
    try {
      // Wait a bit to ensure the hidden card is rendered
      await new Promise(resolve => setTimeout(resolve, 200));

      const canvas = await html2canvas(hiddenCardRef.current, {
        width: 1000,
        height: 1400,
        scale: 1,
        backgroundColor: '#EDE8E0',
        useCORS: true,
        logging: false,
      });

      const dataUrl = canvas.toDataURL('image/png');
      const filename = `justpickone-${answers.name.toLowerCase().replace(/\s+/g, '-')}.png`;
      downloadImage(dataUrl, filename);
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const CardContent = ({ isPreview = false }: { isPreview?: boolean }) => (
    <div
      className="bg-beige-medium rounded-xl border border-gray-border/60 shadow-[0_4px_20px_rgba(58,53,46,0.1)]"
      style={{ 
        width: isPreview ? '500px' : '1000px',
        height: isPreview ? '600px' : '1400px',
        padding: isPreview ? '28px' : '50px',
        transform: isPreview ? 'none' : 'none',
        transformOrigin: 'top center',
        overflow: 'hidden'
      }}
    >
      {/* Card Content */}
      <div className="h-full flex flex-col" style={{ overflow: 'hidden', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Name */}
        <h1 
          className="font-semibold text-charcoal"
          style={{ 
            fontSize: isPreview ? '20px' : '40px',
            marginBottom: isPreview ? '16px' : '32px',
            letterSpacing: '-0.02em'
          }}
        >
          {answers.name}
        </h1>

        <div 
          className="flex-1 grid grid-cols-2 gap-x-8 gap-y-6 text-charcoal"
          style={{ 
            gap: isPreview ? '12px 16px' : '20px 28px',
            overflow: 'visible',
            alignContent: 'start'
          }}
        >
          {/* Food */}
          <div>
            <h2 
              className="font-medium text-charcoal/50"
              style={{ 
                fontSize: isPreview ? '10px' : '20px',
                marginBottom: isPreview ? '6px' : '12px',
                letterSpacing: '0.05em'
              }}
            >
              ✨ eats
            </h2>
            <div className="flex flex-col" style={{ gap: isPreview ? '4px' : '8px' }}>
              {answers.foodLikes.map((item, i) => (
                <div 
                  key={i}
                  className="text-charcoal"
                  style={{ 
                    fontSize: isPreview ? '12px' : '24px',
                    lineHeight: '1.4'
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            {answers.foodNos && answers.foodNos.length > 0 && (
              <div 
                className="border-t border-gray-border/50"
                style={{ 
                  marginTop: isPreview ? '6px' : '12px',
                  paddingTop: isPreview ? '6px' : '12px'
                }}
              >
                <div 
                  className="font-medium text-charcoal/50"
                  style={{ 
                    fontSize: isPreview ? '10px' : '20px',
                    marginBottom: isPreview ? '6px' : '12px'
                  }}
                >
                  🚫 hard pass
                </div>
                <div className="flex flex-col" style={{ gap: isPreview ? '4px' : '8px' }}>
                  {answers.foodNos.map((item, i) => (
                    <div 
                      key={i}
                      className="text-charcoal/65"
                      style={{ 
                        fontSize: isPreview ? '12px' : '24px',
                        lineHeight: '1.4'
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Watch */}
          <div>
            <h2 
              className="font-medium text-charcoal/50"
              style={{ 
                fontSize: isPreview ? '10px' : '20px',
                marginBottom: isPreview ? '6px' : '12px',
                letterSpacing: '0.05em'
              }}
            >
              🎬 watch this
            </h2>
            <div className="flex flex-col" style={{ gap: isPreview ? '4px' : '8px' }}>
              {answers.watchLikes.map((item, i) => (
                <div 
                  key={i}
                  className="text-charcoal"
                  style={{ 
                    fontSize: isPreview ? '12px' : '24px',
                    lineHeight: '1.4'
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            {answers.watchNos && answers.watchNos.length > 0 && (
              <div 
                className="border-t border-gray-border/50"
                style={{ 
                  marginTop: isPreview ? '6px' : '12px',
                  paddingTop: isPreview ? '6px' : '12px'
                }}
              >
                <div 
                  className="font-medium text-charcoal/50"
                  style={{ 
                    fontSize: isPreview ? '10px' : '20px',
                    marginBottom: isPreview ? '6px' : '12px'
                  }}
                >
                  skip these
                </div>
                <div className="flex flex-col" style={{ gap: isPreview ? '4px' : '8px' }}>
                  {answers.watchNos.map((item, i) => (
                    <div 
                      key={i}
                      className="text-charcoal/65"
                      style={{ 
                        fontSize: isPreview ? '12px' : '24px',
                        lineHeight: '1.4'
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Do */}
          <div>
            <h2 
              className="font-medium text-charcoal/50"
              style={{ 
                fontSize: isPreview ? '10px' : '20px',
                marginBottom: isPreview ? '6px' : '12px',
                letterSpacing: '0.05em'
              }}
            >
              ✨ down for
            </h2>
            <div className="flex flex-col" style={{ gap: isPreview ? '4px' : '8px' }}>
              {answers.doLikes.map((item, i) => (
                <div 
                  key={i}
                  className="text-charcoal"
                  style={{ 
                    fontSize: isPreview ? '12px' : '24px',
                    lineHeight: '1.4'
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Drink Order */}
          {answers.drinkOrder && (
            <div>
              <h2 
                className="font-medium text-charcoal/50"
                style={{ 
                  fontSize: isPreview ? '10px' : '20px',
                  marginBottom: isPreview ? '6px' : '12px',
                  letterSpacing: '0.05em'
                }}
              >
                ☕ usual order
              </h2>
              <div 
                className="text-charcoal"
                style={{ 
                  fontSize: isPreview ? '12px' : '24px',
                  lineHeight: '1.4'
                }}
              >
                {answers.drinkOrder}
              </div>
            </div>
          )}

          {/* Indecisive Style */}
          {answers.indecisiveStyle && (
            <div 
              className="col-span-2 border-t border-gray-border/50"
              style={{ 
                paddingTop: isPreview ? '12px' : '24px',
                marginTop: isPreview ? '8px' : '16px'
              }}
            >
              <div 
                className="font-medium text-charcoal/50"
                style={{ 
                  fontSize: isPreview ? '10px' : '20px',
                  marginBottom: isPreview ? '6px' : '12px'
                }}
              >
                🎯 vibe check
              </div>
              <div 
                className="italic text-charcoal/75"
                style={{ 
                  fontSize: isPreview ? '12px' : '24px',
                  lineHeight: '1.4'
                }}
              >
                "{answers.indecisiveStyle}"
              </div>
            </div>
          )}

          {/* Anything Else */}
          {answers.anythingElse && (
            <div 
              className="col-span-2 border-t border-gray-border/50"
              style={{ 
                paddingTop: isPreview ? '12px' : '24px',
                marginTop: isPreview ? '8px' : '16px'
              }}
            >
              <div 
                className="font-medium text-charcoal/50"
                style={{ 
                  fontSize: isPreview ? '10px' : '20px',
                  marginBottom: isPreview ? '6px' : '12px'
                }}
              >
                ☕ spill the tea
              </div>
              <div 
                className="text-charcoal/75"
                style={{ 
                  fontSize: isPreview ? '12px' : '24px',
                  lineHeight: '1.4'
                }}
              >
                {answers.anythingElse}
              </div>
            </div>
          )}

          {/* Note for Picker */}
          {answers.noteForPicker && (
            <div 
              className="col-span-2 border-t border-gray-border/50"
              style={{ 
                paddingTop: isPreview ? '8px' : '14px',
                marginTop: isPreview ? '6px' : '10px',
                marginBottom: isPreview ? '12px' : '24px',
                gridColumn: '1 / -1',
                display: 'block',
                flexShrink: 0
              }}
            >
              <div 
                className="font-medium text-charcoal/50"
                style={{ 
                  fontSize: isPreview ? '10px' : '18px',
                  marginBottom: isPreview ? '4px' : '8px',
                  letterSpacing: '0.05em'
                }}
              >
                💌 ps
              </div>
              <div 
                className="text-charcoal/75 break-words"
                style={{ 
                  fontSize: isPreview ? '11px' : '20px',
                  lineHeight: '1.3'
                }}
              >
                {answers.noteForPicker}
              </div>
            </div>
          )}
        </div>

        {/* Watermark */}
        <div 
          className="text-center"
            style={{ 
              paddingTop: isPreview ? '16px' : '24px',
              paddingBottom: isPreview ? '12px' : '20px',
              marginTop: 'auto',
              flexShrink: 0,
              display: 'block'
            }}
        >
            <p 
            className="text-charcoal/40"
            style={{ 
              fontSize: isPreview ? '10px' : '18px',
              lineHeight: '1.4'
            }}
          >
            made with{' '}
            {isPreview ? (
              <a 
                href="https://justpickone.shop" 
                target="_blank" 
                rel="noopener noreferrer"
                className="underline hover:text-charcoal/60 transition-colors"
                style={{ textDecoration: 'underline' }}
              >
                justpickone.shop
              </a>
            ) : (
              <span style={{ textDecoration: 'underline' }}>justpickone.shop</span>
            )}
            {' '}by{' '}
            {isPreview ? (
              <a 
                href="https://instagram.com/tansgrid" 
                target="_blank" 
                rel="noopener noreferrer"
                className="underline hover:text-charcoal/60 transition-colors"
                style={{ textDecoration: 'underline' }}
              >
                T
              </a>
            ) : (
              <span style={{ textDecoration: 'underline' }}>T</span>
            )}
          </p>
        </div>
      </div>
    </div>
  );

  const handleMakeAnother = () => {
    clearAnswers();
    onMakeAnother();
  };

  return (
    <div className="min-h-screen flex flex-col px-5 sm:px-6 py-6 sm:py-8 mobile-safe-top mobile-safe-bottom">
      <div className="w-full max-w-[480px] mx-auto space-y-2 fade-in flex flex-col">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-3xl font-medium text-charcoal tracking-tight">
            your stash is ready
          </h2>
          <p className="text-base text-charcoal/70">
            save this and share it when someone asks what you want
          </p>
        </div>

        {/* Card Preview */}
        <div className="flex justify-center overflow-visible -mx-5 sm:-mx-6 px-5 sm:px-6 -mb-4">
          <div ref={cardRef} className="scale-[0.7] sm:scale-80 md:scale-90 origin-top">
            <CardContent isPreview={true} />
          </div>
        </div>

        {/* Hidden full-size card for generation */}
        <div 
          ref={hiddenCardRef}
          className="fixed -left-[9999px] top-0 pointer-events-none"
          style={{ width: '1000px', height: '1400px' }}
        >
          <CardContent isPreview={false} />
        </div>

        {/* Actions - Stacked vertically on mobile */}
        <div className="space-y-3 -mt-6">
          <button
            onClick={handleDownload}
            disabled={isGenerating || !isReady}
            className="w-full py-4 px-6 rounded-lg font-medium bg-charcoal text-beige-light active:bg-soft-black transition-all duration-200 active:scale-[0.98] shadow-[0_2px_8px_rgba(58,53,46,0.12)] disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-h-[52px] text-base"
          >
            {isGenerating ? 'making your stash...' : 'download'}
          </button>

          <div className="flex gap-3">
            <button
              onClick={onEdit}
              className="flex-1 py-4 px-4 rounded-lg font-medium border border-gray-border bg-beige-warm/30 text-charcoal active:bg-beige-medium transition-all duration-200 active:scale-[0.98] touch-manipulation min-h-[52px] text-base"
            >
              edit
            </button>
            <button
              onClick={handleMakeAnother}
              className="flex-1 py-4 px-4 rounded-lg font-medium border border-gray-border bg-beige-warm/30 text-charcoal active:bg-beige-medium transition-all duration-200 active:scale-[0.98] touch-manipulation min-h-[52px] text-base"
            >
              make another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

