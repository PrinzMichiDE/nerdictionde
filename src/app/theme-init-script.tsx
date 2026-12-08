export function ThemeInitScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            try {
              var theme = localStorage.getItem('theme');
              var root = document.documentElement;
              
              if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                root.classList.add('dark');
              } else {
                root.classList.remove('dark');
              }
            } catch (e) {
              // localStorage may be unavailable in private browsing
              var root = document.documentElement;
              if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                root.classList.add('dark');
              }
            }
          })();
        `,
      }}
    />
  );
}
