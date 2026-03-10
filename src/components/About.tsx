export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Executive Summary
        </h2>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-slate-700 shadow-2xl">
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-slate-300 leading-relaxed mb-6">
              As a recent <span className="text-cyan-400 font-semibold">Bachelor of Science in Computer Science graduate</span> with a CGPA of 3.33/4.00,
              I bring a strong academic foundation combined with practical expertise in cybersecurity and secure systems engineering.
            </p>

            <p className="text-slate-300 leading-relaxed mb-6">
              My professional focus encompasses <span className="text-cyan-400 font-semibold">web application security</span>,
              <span className="text-cyan-400 font-semibold"> penetration testing</span>, and
              <span className="text-cyan-400 font-semibold"> secure software architecture design</span>. Through hands-on experience
              in vulnerability assessment and exploitation, I have developed comprehensive expertise in identifying and mitigating
              OWASP Top 10 vulnerabilities across diverse web applications and network environments.
            </p>

            <p className="text-slate-300 leading-relaxed mb-6">
              My technical capabilities extend to <span className="text-cyan-400 font-semibold">penetration testing methodologies</span> covering
              web applications, network infrastructure, and system-level security assessments. I specialize in designing and implementing
              secure authentication mechanisms, role-based access control systems, and hardened deployment architectures for critical applications.
            </p>

            <p className="text-slate-300 leading-relaxed mb-6">
              Beyond practical security implementation, I maintain a strong research orientation toward
              <span className="text-cyan-400 font-semibold"> secure system architecture for critical infrastructure</span>,
              <span className="text-cyan-400 font-semibold"> next-generation communication security</span>, and
              <span className="text-cyan-400 font-semibold"> cyber threat intelligence</span>. My work on life-critical systems,
              including emergency dispatch platforms, demonstrates my commitment to security in high-stakes environments.
            </p>

            <p className="text-slate-300 leading-relaxed">
              I am pursuing advanced research opportunities in cybersecurity at the graduate level, with particular interest in
              contributing to the development of resilient digital infrastructures and secure systems for next-generation applications.
              My long-term goal is to advance the field of cybersecurity research while building practical, deployable solutions
              that protect critical digital assets in an increasingly interconnected world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
