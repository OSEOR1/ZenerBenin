import useRevealOnScroll from '../hooks/useRevealOnScroll.js';

/** Bloc qui apparaît en fondu quand il entre dans l'écran. */
function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, visible] = useRevealOnScroll(0.15);
  return (
    <Tag ref={ref} className={`zn-reveal${visible ? ' is-visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
