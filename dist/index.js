import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const WEIGHT_NAMES = {
    '100': '100', '200': '200', '300': '300', '400': '400', '500': '500',
    '600': '600', '700': '700', '800': '800', '900': '900',
};
function AnimatedTextGradientHero(props) {
    const { reducedMotion, heading = 'Animated\nGradient Text', color1 = '#ff6b6b', color2 = '#4ecdc4', useColor3 = true, color3 = '#45b7d1', useColor4 = false, color4 = '#96ceb4', useColor5 = false, color5 = '#feca57', animationSpeed = 8, gradientAngle = 90, fontSize = 140, letterSpacing = -0.02, textAlign = 'center', headingFontFamily = 'Inter', headingFontWeight = '900', transparentBackground = false, bgColor = '#0b0c14', } = props;
    const weight = WEIGHT_NAMES[String(headingFontWeight)] ?? '900';
    useHeroReady(props);
    React.useEffect(() => {
        if (!headingFontFamily || headingFontFamily === 'Inherit')
            return;
        try {
            loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
        }
        catch { /* */ }
    }, [headingFontFamily]);
    const colors = [color1, color2,
        useColor3 ? color3 : null,
        useColor4 ? color4 : null,
        useColor5 ? color5 : null,
    ].filter(Boolean);
    // Loop: append the first colour at the end so the keyframe wraps seamlessly.
    const colorsLooped = [...colors, colors[0]];
    const angle = Number(gradientAngle) || 90;
    const gradient = `linear-gradient(${angle}deg, ${colorsLooped.join(', ')})`;
    const speed = Math.max(0.5, Number(animationSpeed) || 8);
    const fallbackFontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const resolvedFontStack = headingFontFamily && headingFontFamily !== 'Inherit'
        ? `"${headingFontFamily}", ${fallbackFontStack}`
        : `var(--crazygl-font-heading, inherit), ${fallbackFontStack}`;
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-atg-content", style: { textAlign }, children: _jsx("crazygl-heading", { class: "crazygl-atg-heading", role: "heading", "aria-level": 1, style: {
                            fontFamily: resolvedFontStack,
                            fontSize: `${Math.max(20, Number(fontSize) || 140)}px`,
                            fontWeight: weight,
                            letterSpacing: `${Number(letterSpacing) || 0}em`,
                            textAlign,
                            lineHeight: 1.05,
                            whiteSpace: 'pre-wrap',
                            backgroundImage: gradient,
                            backgroundSize: '400% 400%',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                            WebkitTextFillColor: 'transparent',
                            animation: reducedMotion ? 'none' : `crazygl-atg-shift ${speed}s linear infinite`,
                        }, children: heading }) }) })] }));
}
export default function AnimatedTextGradient(props) {
    return _jsx(CrazyGLWrapper, { hero: AnimatedTextGradientHero, metadata: metadata, ...props });
}
export { metadata };
