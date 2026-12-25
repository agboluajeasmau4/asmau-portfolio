
import { motion } from "framer-motion";
import {
  MessageCircle,
  Search,
  Lightbulb,
  FileText,
  Code2,
  CheckCircle2,
  ArrowUpRight,
  CreditCard,
  RefreshCw,
  MessagesSquare,
  Wrench,
  Wallet,
} from "lucide-react";

import "../styles/WorkingTogether.css";

const process = [
  {
    number: "01",
    title: "Understand your business",
    description:
      "We begin with a conversation about your business, audience, products or services, and what you want to achieve.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Identify the challenge",
    description:
      "We discuss your current problems, what isn't working and the opportunities you want to explore.",
    icon: Search,
  },
  {
    number: "03",
    title: "Explore the solution",
    description:
      "We discuss how a website or digital solution can address your needs, including references, features and expectations.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Define the project",
    description:
      "You receive a clear project scope, deliverables, quotation, estimated timeline and payment arrangement.",
    icon: FileText,
  },
  {
    number: "05",
    title: "Design and develop",
    description:
      "I work on the approved project, sharing progress and communicating with you at agreed stages.",
    icon: Code2,
  },
  {
    number: "06",
    title: "Review and deliver",
    description:
      "We review the completed work, address agreed revisions, test the result and complete the handover.",
    icon: CheckCircle2,
  },
];

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Business websites, portfolio websites, landing pages and online brand experiences.",
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Responsive interfaces, React applications and frontend implementation.",
  },
  {
    number: "03",
    title: "Business Websites",
    description:
      "Product catalogues, service listings and customer enquiry experiences.",
  },
  {
    number: "04",
    title: "Product Development Collaboration",
    description:
      "Frontend development contributions to collaborative digital products.",
  },
];

const engagementTerms = [
  {
    number: "01",
    title: "Payment structure",
    description:
      "A 50% deposit is required before project work begins. The remaining balance follows the payment schedule agreed upon before delivery.",
    icon: CreditCard,
  },
  {
    number: "02",
    title: "Revisions",
    description:
      "Revision arrangements are agreed upon for each project. Requests outside the approved project scope may attract additional charges.",
    icon: RefreshCw,
  },
  {
    number: "03",
    title: "Communication",
    description:
      "Project communication takes place through WhatsApp and email, with scheduled calls where necessary.",
    icon: MessagesSquare,
  },
  {
    number: "04",
    title: "Maintenance and support",
    description:
      "Post-delivery maintenance, updates and ongoing technical support are discussed separately.",
    icon: Wrench,
  },
  {
    number: "05",
    title: "Pricing and quotations",
    description:
      "I offer predefined service packages as well as custom quotations based on project scope, complexity and requirements.",
    icon: Wallet,
  },
];

function WorkingTogether() {
  return (
    <section className="working-section" id="working-together">
      <div className="working-container">
        <motion.div
          className="working-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">WORKING TOGETHER</span>

          <h2>
            Let's solve the right
            <span> problem.</span>
          </h2>

          <p>
            Every project begins with understanding. I want to know
            what your business needs, what challenges you're facing
            and how technology can help move things forward.
          </p>
        </motion.div>

        <div className="working-intro">
          <div className="working-intro-label">
            <span>MY APPROACH</span>
            <h3>Before the website, there's a problem worth solving.</h3>
          </div>

          <p>
            I don't believe in recommending a website simply because
            someone asks for one. I first want to understand the
            business and determine what kind of digital experience
            would actually be useful.
          </p>
        </div>

        <div className="working-services">
          <div className="working-subheading">
            <span>WHAT I CAN HELP WITH</span>
            <h3>Services & capabilities</h3>
          </div>

          <div className="working-services-grid">
            {services.map((service) => (
              <article className="working-service" key={service.number}>
                <span>{service.number}</span>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="working-process">
          <div className="working-subheading">
            <span>FROM FIRST CONVERSATION TO DELIVERY</span>
            <h3>How we work together</h3>
            <p>
              A clear process helps both sides understand what
              happens at every stage.
            </p>
          </div>

          <div className="working-process-grid">
            {process.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  className="working-step"
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <div className="working-step-top">
                    <div className="working-step-icon">
                      <Icon size={20} />
                    </div>
                    <span>{step.number}</span>
                  </div>

                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* PROJECT ENGAGEMENT TERMS */}
        <div className="working-engagement">
          <div className="working-subheading">
            <span>PROJECT ENGAGEMENT</span>
            <h3>Clear expectations. Better collaboration.</h3>
            <p>
              A few things to know before we begin working together.
              Specific arrangements are confirmed for each project.
            </p>
          </div>

          <div className="working-engagement-grid">
            {engagementTerms.map((term, index) => {
              const Icon = term.icon;

              return (
                <motion.article
                  className="working-engagement-card"
                  key={term.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                  }}
                >
                  <div className="working-engagement-top">
                    <div className="working-engagement-icon">
                      <Icon size={19} />
                    </div>
                    <span>{term.number}</span>
                  </div>

                  <h4>{term.title}</h4>
                  <p>{term.description}</p>
                </motion.article>
              );
            })}
          </div>

          <p className="working-engagement-note">
            All project details, deliverables, timelines and payment
            arrangements are confirmed before work begins.
          </p>
        </div>

        <motion.div
          className="working-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>Let's talk about what you need.</h3>
            <p>
              Tell me about your business, your current challenges
              and what you hope to achieve.
            </p>
          </div>

          <a href="#contact" className="working-cta-link">
            Start a conversation
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default WorkingTogether;
