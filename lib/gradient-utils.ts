import type React from "react"
import type { BuilderComponent } from "./funnel-builder"

export function getComponentStyles(component: BuilderComponent): React.CSSProperties {
  const styles: React.CSSProperties = {}

  if (component.useGradient && component.gradientFrom) {
    const gradientType = component.gradientType || "linear"
    const direction = component.gradientDirection || "to-br"

    const stops = [
      component.gradientFrom,
      component.gradientVia,
      component.gradientTo || component.gradientFrom,
    ]
      .filter(Boolean)
      .join(", ")

    if (gradientType === "linear") {
      styles.backgroundImage = `linear-gradient(${direction}, ${stops})`
    } else {
      styles.backgroundImage = `radial-gradient(circle, ${stops})`
    }
  } else if (component.backgroundColor) {
    styles.backgroundColor = component.backgroundColor
  }

  if (component.textColor) {
    styles.color = component.textColor
  }

  return styles
}

export function getButtonStyles(component: BuilderComponent): React.CSSProperties {
  const styles: React.CSSProperties = {}

  if (component.buttonColor) {
    styles.backgroundColor = component.buttonColor
  }

  if (component.buttonTextColor) {
    styles.color = component.buttonTextColor
  }

  return styles
}