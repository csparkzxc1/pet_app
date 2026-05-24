import React from "react";
import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";
import type { Expression, Outfit, Hat } from "@/types";

interface CharacterSvgProps {
  expression: Expression;
  outfit: Outfit;
  hat: Hat;
  size?: number;
}

function getEyes(expression: Expression) {
  switch (expression) {
    case "happy":
    case "excited":
      return (
        <>
          <Path d="M105 115 Q115 105 125 115" stroke="#4A3728" strokeWidth={3} fill="none" />
          <Path d="M175 115 Q185 105 195 115" stroke="#4A3728" strokeWidth={3} fill="none" />
        </>
      );
    case "sad":
      return (
        <>
          <Ellipse cx={115} cy={115} rx={7} ry={9} fill="#4A3728" />
          <Ellipse cx={185} cy={115} rx={7} ry={9} fill="#4A3728" />
          <Path d="M108 108 Q115 113 122 108" stroke="#4A3728" strokeWidth={2} fill="none" />
          <Path d="M178 108 Q185 113 192 108" stroke="#4A3728" strokeWidth={2} fill="none" />
        </>
      );
    case "sleepy":
    case "tired":
      return (
        <>
          <Path d="M105 115 L125 115" stroke="#4A3728" strokeWidth={3} strokeLinecap="round" />
          <Path d="M175 115 L195 115" stroke="#4A3728" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case "angry":
      return (
        <>
          <Ellipse cx={115} cy={117} rx={6} ry={7} fill="#4A3728" />
          <Ellipse cx={185} cy={117} rx={6} ry={7} fill="#4A3728" />
          <Path d="M102 105 L128 110" stroke="#4A3728" strokeWidth={3} strokeLinecap="round" />
          <Path d="M198 105 L172 110" stroke="#4A3728" strokeWidth={3} strokeLinecap="round" />
        </>
      );
    case "love":
      return (
        <>
          <Path d="M108 112 Q108 105 115 105 Q122 105 122 112 Q122 120 115 125 Q108 120 108 112Z" fill="#FF6B8A" />
          <Path d="M178 112 Q178 105 185 105 Q192 105 192 112 Q192 120 185 125 Q178 120 178 112Z" fill="#FF6B8A" />
        </>
      );
    case "wink":
      return (
        <>
          <Ellipse cx={115} cy={115} rx={7} ry={8} fill="#4A3728" />
          <Circle cx={111} cy={112} r={2} fill="white" />
          <Path d="M175 115 Q185 105 195 115" stroke="#4A3728" strokeWidth={3} fill="none" />
        </>
      );
    case "curious":
      return (
        <>
          <Ellipse cx={115} cy={113} rx={8} ry={10} fill="#4A3728" />
          <Circle cx={112} cy={110} r={3} fill="white" />
          <Ellipse cx={185} cy={115} rx={7} ry={8} fill="#4A3728" />
          <Circle cx={182} cy={112} r={2} fill="white" />
        </>
      );
    default:
      return (
        <>
          <Ellipse cx={115} cy={115} rx={7} ry={8} fill="#4A3728" />
          <Circle cx={112} cy={112} r={2} fill="white" />
          <Ellipse cx={185} cy={115} rx={7} ry={8} fill="#4A3728" />
          <Circle cx={182} cy={112} r={2} fill="white" />
        </>
      );
  }
}

function getMouth(expression: Expression) {
  switch (expression) {
    case "happy":
    case "excited":
      return <Path d="M130 145 Q150 165 170 145" stroke="#4A3728" strokeWidth={3} fill="none" />;
    case "sad":
      return <Path d="M130 155 Q150 140 170 155" stroke="#4A3728" strokeWidth={3} fill="none" />;
    case "angry":
      return <Path d="M135 150 L165 150" stroke="#4A3728" strokeWidth={3} strokeLinecap="round" />;
    case "sleepy":
    case "tired":
      return <Ellipse cx={150} cy={150} rx={8} ry={6} fill="#4A3728" />;
    case "love":
      return <Path d="M135 145 Q150 160 165 145" stroke="#FF6B8A" strokeWidth={3} fill="none" />;
    case "wink":
      return (
        <>
          <Path d="M135 145 Q150 160 165 145" stroke="#4A3728" strokeWidth={3} fill="none" />
          <Path d="M165 145 L170 143" stroke="#4A3728" strokeWidth={2} strokeLinecap="round" />
        </>
      );
    case "curious":
      return <Ellipse cx={150} cy={150} rx={6} ry={8} fill="#4A3728" />;
    default:
      return <Path d="M135 148 Q150 155 165 148" stroke="#4A3728" strokeWidth={2.5} fill="none" />;
  }
}

function getCheeks(expression: Expression) {
  if (["happy", "excited", "love", "wink"].includes(expression)) {
    return (
      <>
        <Ellipse cx={90} cy={135} rx={12} ry={8} fill="#FFB5B5" opacity={0.5} />
        <Ellipse cx={210} cy={135} rx={12} ry={8} fill="#FFB5B5" opacity={0.5} />
      </>
    );
  }
  return null;
}

function getOutfitLayer(outfit: Outfit) {
  switch (outfit) {
    case "hoodie":
      return (
        <G>
          <Path
            d="M100 180 Q100 170 110 165 L190 165 Q200 170 200 180 L200 240 L100 240 Z"
            fill="#6B8E9B"
            stroke="#5A7D8A"
            strokeWidth={1.5}
          />
          <Rect x={140} y={175} width={20} height={25} rx={5} fill="#5A7D8A" />
        </G>
      );
    case "raincoat":
      return (
        <G>
          <Path
            d="M95 175 Q95 165 110 160 L190 160 Q205 165 205 175 L205 245 L95 245 Z"
            fill="#FFD93D"
            stroke="#E6C235"
            strokeWidth={1.5}
          />
          <Circle cx={150} cy={190} r={4} fill="#E6C235" />
          <Circle cx={150} cy={210} r={4} fill="#E6C235" />
          <Circle cx={150} cy={230} r={4} fill="#E6C235" />
        </G>
      );
    case "hanbok":
      return (
        <G>
          <Path
            d="M105 175 L195 175 L210 250 L90 250 Z"
            fill="#E8A0BF"
            stroke="#D48EAD"
            strokeWidth={1.5}
          />
          <Path
            d="M120 170 L180 170 L175 195 L125 195 Z"
            fill="#FFFFFF"
            stroke="#D48EAD"
            strokeWidth={1}
          />
          <Path d="M145 175 Q150 185 155 175" stroke="#D48EAD" strokeWidth={2} fill="none" />
        </G>
      );
    case "pajama":
      return (
        <G>
          <Path
            d="M100 180 Q100 170 110 165 L190 165 Q200 170 200 180 L200 240 L100 240 Z"
            fill="#B8D4E3"
            stroke="#A0C4D5"
            strokeWidth={1.5}
          />
          <Circle cx={130} cy={195} r={3} fill="#A0C4D5" />
          <Circle cx={150} cy={205} r={3} fill="#A0C4D5" />
          <Circle cx={170} cy={195} r={3} fill="#A0C4D5" />
          <Circle cx={140} cy={220} r={3} fill="#A0C4D5" />
          <Circle cx={160} cy={220} r={3} fill="#A0C4D5" />
        </G>
      );
    default:
      return null;
  }
}

function getHatLayer(hat: Hat) {
  switch (hat) {
    case "beanie":
      return (
        <G>
          <Path
            d="M100 80 Q100 50 150 45 Q200 50 200 80 L200 90 L100 90 Z"
            fill="#E74C3C"
            stroke="#C0392B"
            strokeWidth={1.5}
          />
          <Rect x={95} y={85} width={110} height={12} rx={4} fill="#C0392B" />
          <Circle cx={150} cy={45} r={8} fill="#E74C3C" />
        </G>
      );
    case "huntingcap":
      return (
        <G>
          <Path
            d="M95 85 Q100 55 150 50 Q200 55 205 85 Z"
            fill="#8B6914"
            stroke="#6B4F10"
            strokeWidth={1.5}
          />
          <Path
            d="M95 85 L75 90 Q73 85 80 82 Z"
            fill="#6B4F10"
          />
          <Circle cx={150} cy={62} r={5} fill="#6B4F10" />
        </G>
      );
    case "headband":
      return (
        <G>
          <Path
            d="M95 80 Q150 70 205 80 Q150 90 95 80 Z"
            fill="#FF9ECD"
            stroke="#FF7EB3"
            strokeWidth={1}
          />
          <Circle cx={120} cy={75} r={8} fill="#FF7EB3" />
          <Circle cx={115} cy={70} r={6} fill="#FFB5D4" />
        </G>
      );
    case "seasonal":
      return (
        <G>
          <Path
            d="M90 85 Q95 55 150 48 Q205 55 210 85 Z"
            fill="#FF6B35"
            stroke="#E55B25"
            strokeWidth={1.5}
          />
          <Rect x={88} y={82} width={124} height={10} rx={3} fill="#E55B25" />
          <Path d="M145 48 L150 30 L155 48" fill="#4CAF50" />
          <Circle cx={150} cy={30} r={5} fill="#4CAF50" />
        </G>
      );
    default:
      return null;
  }
}

export function CharacterSvg({
  expression,
  outfit,
  hat,
  size = 300,
}: CharacterSvgProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 300 300">
      {/* Body */}
      <Ellipse cx={150} cy={220} rx={55} ry={45} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />

      {/* Head */}
      <Circle cx={150} cy={120} r={70} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />

      {/* Ears */}
      <Ellipse cx={90} cy={85} rx={18} ry={25} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />
      <Ellipse cx={90} cy={85} rx={10} ry={16} fill="#FFD1C1" />
      <Ellipse cx={210} cy={85} rx={18} ry={25} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />
      <Ellipse cx={210} cy={85} rx={10} ry={16} fill="#FFD1C1" />

      {/* Arms */}
      <Ellipse cx={90} cy={225} rx={18} ry={12} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} transform="rotate(-20 90 225)" />
      <Ellipse cx={210} cy={225} rx={18} ry={12} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} transform="rotate(20 210 225)" />

      {/* Feet */}
      <Ellipse cx={130} cy={265} rx={18} ry={10} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />
      <Ellipse cx={170} cy={265} rx={18} ry={10} fill="#F5E6D3" stroke="#E8D5C0" strokeWidth={2} />

      {/* Outfit (behind face) */}
      {getOutfitLayer(outfit)}

      {/* Expression */}
      {getEyes(expression)}
      {getMouth(expression)}
      {getCheeks(expression)}

      {/* Hat (on top) */}
      {getHatLayer(hat)}
    </Svg>
  );
}
