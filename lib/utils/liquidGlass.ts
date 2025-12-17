/**
 * Optical Liquid Glass - Mouse Tracking Utility
 * Gère le spotlight (Traveling Light) qui suit la position de la souris
 * pour créer l'effet de lumière qui traverse le verre
 */

export function initLiquidGlassSpotlight(element: HTMLElement): () => void {
  if (!element) return () => {};

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    
    // Position de la souris relative à l'élément (en pourcentage)
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Mise à jour des variables CSS pour le spotlight
    element.style.setProperty('--mouse-x', `${x}%`);
    element.style.setProperty('--mouse-y', `${y}%`);
  };

  const handleMouseLeave = () => {
    // Réinitialiser à la position centrale quand la souris quitte
    element.style.setProperty('--mouse-x', '50%');
    element.style.setProperty('--mouse-y', '50%');
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  // Cleanup function
  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
}




