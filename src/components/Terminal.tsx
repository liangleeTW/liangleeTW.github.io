import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo, skills, projects, experiences, publications, conferences, education, contacts, commands } from '@/lib/info';

interface CommandOutput {
    id: string;
    command: string;
    output: React.ReactNode;
    timestamp: Date;
}

interface TerminalProps {
    className?: string;
}

const Terminal: React.FC<TerminalProps> = ({ className = "" }) => {
    const [commandHistory, setCommandHistory] = useState<CommandOutput[]>([]);
    const [currentCommand, setCurrentCommand] = useState('');
    const [commandIndex, setCommandIndex] = useState(-1);
    const [typedText, setTypedText] = useState('');
    const [isTypingBanner, setIsTypingBanner] = useState(true);
    const inputRef = useRef<HTMLInputElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);

    const typedCommands = useRef<string[]>([]);
    const bannerText = "Welcome to my terminal! Type 'help' to see available commands.";
    const typingSpeed = 50;
    const username = "lianglee";
    const prompt = `${username}@portfolio`;
    const portfolioCommands = ["about", "education", "experience", "publications", "conferences", "resume", "personal"];
    const terminalCommands = ["help", "clear", "ls", "pwd", "whoami", "date", "echo", "banner", "history"];
    const visibleCommands = [...portfolioCommands, ...terminalCommands];

    const handleTerminalClick = (e: React.MouseEvent) => {
        const target = e.target as HTMLElement;
        const selectedText = window.getSelection()?.toString();
        if (selectedText) return;

        // Don't focus if clicking on interactive elements
        if (target.tagName !== 'BUTTON' && target.tagName !== 'A' && !target.closest('button') && !target.closest('a')) {
            if (inputRef.current) {
                inputRef.current.focus();
            }
        }
    };

    useEffect(() => {
        // Auto-focus input
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    useEffect(() => {
        const handleWindowKeyDown = (e: KeyboardEvent) => {
            if (document.activeElement === inputRef.current) return;
            if (e.metaKey || e.ctrlKey || e.altKey) return;
            if (window.getSelection()?.toString()) return;

            const target = e.target as HTMLElement | null;
            const isInteractive = target?.closest('input, textarea, button, a, [contenteditable="true"]');
            if (isInteractive) return;

            inputRef.current?.focus();

            if (e.key.length === 1) {
                e.preventDefault();
                setCurrentCommand(prev => prev + e.key);
            } else if (e.key === "Backspace") {
                e.preventDefault();
                setCurrentCommand(prev => prev.slice(0, -1));
            } else if (e.key === "Enter") {
                e.preventDefault();
                const cmd = currentCommand.trim();
                if (cmd) {
                    typedCommands.current.push(cmd);
                    setCommandIndex(-1);
                }
                executeCommand(cmd);
                setCurrentCommand('');
            }
        };

        window.addEventListener("keydown", handleWindowKeyDown);
        return () => window.removeEventListener("keydown", handleWindowKeyDown);
    }, [currentCommand]);

    useEffect(() => {
        // Scroll to bottom when new command is added
        if (terminalRef.current) {
            terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
    }, [commandHistory]);

    useEffect(() => {
        // Typing animation for banner
        if (isTypingBanner && commandHistory.length === 0) {
            let index = 0;
            const typeText = () => {
                if (index < bannerText.length) {
                    setTypedText(bannerText.slice(0, index + 1));
                    index++;
                    setTimeout(typeText, typingSpeed);
                } else {
                    setIsTypingBanner(false);
                }
            };
            setTimeout(typeText, 500); // Delay before starting
        }
    }, [isTypingBanner, commandHistory.length, bannerText]);

    const executeCommand = async (cmd: string) => {
        const trimmedCmd = cmd.trim().toLowerCase();
        const args = trimmedCmd.split(' ').filter(arg => arg.length > 0);

        let output: React.ReactNode = null;

        // Add a small delay for better UX
        await new Promise(resolve => setTimeout(resolve, 100));

        switch (args[0]) {
            case 'help':
                output = renderHelp();
                break;
            case 'about':
                output = renderAbout();
                break;
            case 'skills':
                output = renderSkills();
                break;
            case 'projects':
                output = renderProjects();
                break;
            case 'ls':
                output = renderLs();
                break;
            case 'experience':
                output = renderExperience();
                break;
            case 'publications':
                output = renderPublications();
                break;
            case 'conferences':
                output = renderConferences();
                break;
            case 'education':
                output = renderEducation();
                break;
            case 'contact':
                output = renderContact();
                break;
            case 'social':
                output = renderSocial();
                break;
            case 'resume':
                output = renderResume();
                break;
            case 'personal':
                output = <span className="text-green-400">Opening personal site...</span>;
                window.setTimeout(() => {
                    window.location.assign(`${import.meta.env.BASE_URL}personal/`);
                }, 250);
                break;
            case 'history':
                output = renderHistory();
                break;
            case 'clear':
                setCommandHistory([]);
                return;
            case 'pwd':
                output = <span className="text-blue-400">~/portfolio</span>;
                break;
            case 'whoami':
                output = <span className="text-green-400">{username}</span>;
                break;
            case 'date':
                output = <span className="text-yellow-400">{new Date().toLocaleString()}</span>;
                break;
            case 'echo':
                output = <span className="text-zinc-200">{args.slice(1).join(' ')}</span>;
                break;
            case 'banner':
                output = renderBanner();
                break;
            default:
                if (trimmedCmd === '') {
                    output = null;
                } else {
                    output = (
                        <span className="text-red-400">
                            Command not found: {args[0]}. Type <span className="text-green-400">help</span> for available commands.
                        </span>
                    );
                }
        }

        if (output !== null) {
            const newOutput: CommandOutput = {
                id: Date.now().toString(),
                command: cmd,
                output,
                timestamp: new Date()
            };
            setCommandHistory(prev => [...prev, newOutput]);
        }
    };

    const renderCommandRows = (commandNames: string[]) => (
        <div className="mt-2 space-y-2">
            {commandNames.map((cmd) => (
                <div key={cmd} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 text-sm sm:text-base">
                    <span className="text-blue-400">{cmd}</span>
                    <span className="text-zinc-300">{commands[cmd as keyof typeof commands]}</span>
                </div>
            ))}
        </div>
    );

    const renderHelp = () => (
        <div className="space-y-4">
            <div>
                <div className="text-green-400 font-semibold">Portfolio Commands:</div>
                {renderCommandRows(portfolioCommands)}
            </div>
            <div className="text-purple-400 drop-shadow-[0_0_6px_rgba(192,132,252,0.55)] text-sm">Use `Tab` to autocomplete commands.</div>
            <div>
                <div className="text-green-400 font-semibold">Terminal Commands:</div>
                {renderCommandRows(terminalCommands)}
            </div>
        </div>
    );

    const renderBanner = () => (
        <div className="space-y-3">
            <pre className="overflow-x-auto text-left text-green-400 leading-none text-[10px] sm:text-xs">
{
`
  _                    _          _ 
 | |    ___  ___    ___| |_   __ _| |
 | |   / _ \\/ _ \\  / _ \\ __| / _\` | |
 | |__|  __/  __/ |  __/ |_ | (_| | |_
 |_____\\___|\\___|  \\___|\\__| \\__,_|_(_)
 . . . computational cognitive science . . .
 `
 }
            </pre>
            <div className="text-left text-green-400 text-sm">
                {typedText}
                {isTypingBanner && <span className="animate-pulse">|</span>}
            </div>
        </div>
    );

    const renderAbout = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">About Me</div>
            <div className="space-y-3 text-zinc-200">
                <p>
                    {personalInfo.bio.filter(part => part.type !== "image").map((part, index) => {
                        if (part.type === "text") return <React.Fragment key={index}>{part.value}</React.Fragment>;
                        if (part.type === "link") {
                            return (
                                <a
                                    key={index}
                                    href={part.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-400 hover:underline"
                                >
                                    {part.label}
                                </a>
                            );
                        }
                        return null;
                    })}
                </p>
                {personalInfo.bio.filter(part => part.type === "image").map((part, index) => {
                    const image = (
                        <img
                            src={part.src}
                            alt={part.alt}
                            className="max-h-48 rounded-lg border border-zinc-700 object-cover"
                        />
                    );

                    return part.url ? (
                        <a key={index} href={part.url} target="_blank" rel="noopener noreferrer" className="inline-block">
                            {image}
                        </a>
                    ) : (
                        <React.Fragment key={index}>{image}</React.Fragment>
                    );
                })}
            </div>
        </div>
    );

    const renderSkills = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Technical Skills</div>
            {Object.entries(
                skills.reduce((acc, skill) => {
                    if (!acc[skill.category]) acc[skill.category] = [];
                    acc[skill.category].push(skill);
                    return acc;
                }, {} as Record<string, typeof skills>)
            ).map(([category, categorySkills]) => (
                <div key={category}>
                    <div className="text-blue-400 font-medium mb-2">{category}</div>
                    <div className="grid grid-cols-2 gap-2 ml-4">
                        {categorySkills.map((skill) => (
                            <div key={skill.name} className="flex justify-between items-center">
                                <span className="text-zinc-200">{skill.name}</span>
                                <span className={`text-xs px-2 py-1 rounded ${
                                    skill.level === 'Expert' ? 'bg-green-600/20 text-green-400' :
                                    skill.level === 'Advanced' ? 'bg-blue-600/20 text-blue-400' :
                                    skill.level === 'Intermediate' ? 'bg-yellow-600/20 text-yellow-400' :
                                    'bg-gray-600/20 text-gray-400'
                                }`}>
                                    {skill.level}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );

    const renderProjects = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Featured Projects</div>
            {projects.filter(p => p.featured).map((project, index) => (
                <motion.div
                    key={project.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="border border-zinc-700 rounded-lg p-4 hover:border-zinc-600 transition-all duration-200 cursor-pointer bg-zinc-900/50 hover:bg-zinc-800/50"
                    onClick={() => window.open(project.liveDemoUrl || project.repositoryUrl, '_blank')}
                >
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-blue-400 font-medium hover:underline">{project.name}</h3>
                        <div className="flex gap-2">
                            {project.liveDemoUrl && (
                                <button
                                    className="text-xs bg-green-600/20 text-green-400 px-2 py-1 rounded hover:bg-green-600/30"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        window.open(project.liveDemoUrl, '_blank');
                                    }}
                                >
                                    Demo
                                </button>
                            )}
                            <button
                                className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded hover:bg-blue-600/30"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    window.open(project.repositoryUrl, '_blank');
                                }}
                            >
                                Code
                            </button>
                        </div>
                    </div>
                    <p className="text-zinc-300 text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                        {project.languages.map((lang) => (
                            <span key={lang} className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded">
                                {lang}
                            </span>
                        ))}
                    </div>
                </motion.div>
            ))}
            <div className="text-zinc-500 text-sm text-center mt-4">
                💡 Click on any project to view it, or use the buttons for specific actions
            </div>
        </div>
    );

    const renderLs = () => (
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-blue-400 sm:grid-cols-3">
            {portfolioCommands.map(command => (
                <span key={command}>{command}</span>
            ))}
        </div>
    );

    const renderExperienceDescription = (desc: (typeof experiences)[number]["description"][number]) => {
        if (typeof desc === "string") return desc;

        return desc.map((part, index) => {
            if (part.type === "text") return <React.Fragment key={index}>{part.value}</React.Fragment>;

            return (
                <a
                    key={index}
                    href={part.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline decoration-blue-400/50"
                >
                    {part.label}
                </a>
            );
        });
    };

    const renderExperience = () => (
        <div className="space-y-6">
            {(["Research", "Engineering"] as const).map((category) => (
                <div key={category} className="space-y-4">
                    <div className="text-green-400 font-semibold">{category} Experience</div>
                    {experiences.filter(exp => exp.category === category).map((exp, index) => (
                        <motion.div
                            key={exp.title + exp.company}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="border-l-2 border-blue-500 pl-4"
                        >
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                                <h3 className="text-blue-400 font-medium">{exp.title}</h3>
                                <span className="text-zinc-500 text-sm">{exp.duration}</span>
                            </div>
                            <div className="text-zinc-300 font-medium">{exp.company}</div>
                            <div className="text-zinc-500 text-sm mb-2">{exp.location}</div>
                            <ul className="text-zinc-300 text-sm space-y-1">
                                {exp.description.map((desc, i) => (
                                    <li key={i} className="flex">
                                        <span className="text-green-400 mr-2">-</span>
                                        <span>{renderExperienceDescription(desc)}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-1 mt-2">
                                {exp.technologies.map((tech) => (
                                    <span key={tech} className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            ))}
        </div>
    );

    const renderAuthors = (authors: string) => {
        const name = personalInfo.name;

        return authors.split(name).map((part, index, parts) => (
            <React.Fragment key={index}>
                {part}
                {index < parts.length - 1 && <strong className="font-semibold text-zinc-100">{name}</strong>}
            </React.Fragment>
        ));
    };

    const renderPublications = () => (
        <div className="space-y-4">
            <div className="text-green-400 font-semibold">Publications</div>
            {publications.map((publication, index) => (
                <div key={publication.title} className="grid gap-1 border-l-2 border-blue-500 pl-4 text-sm">
                    <div className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_7rem] sm:items-baseline">
                        <span className="text-blue-400 font-medium">[{index + 1}] {publication.title}</span>
                        <span className="text-yellow-400 sm:text-right">{publication.status}</span>
                    </div>
                    <div className="text-zinc-300">{renderAuthors(publication.authors)}</div>
                    {publication.venue && <div className="text-zinc-400 italic">{publication.venue}</div>}
                    {publication.presentation && <div className="text-zinc-500">{publication.presentation}</div>}
                </div>
            ))}
        </div>
    );

    const renderConferences = () => (
        <div className="space-y-4">
            <div className="text-green-400 font-semibold">Conferences</div>
            {conferences.map((conference) => (
                <div key={conference.title} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-4 border-l-2 border-blue-500 pl-4 text-sm">
                    <span className="text-yellow-400">{conference.year}</span>
                    <div className="space-y-1">
                        <div className="text-blue-400 font-medium">{conference.title}</div>
                        <div className="text-zinc-300">{renderAuthors(conference.authors)}</div>
                        <div className="text-zinc-400 italic">{conference.venue}</div>
                        {conference.note && <div className="text-yellow-400">{conference.note}</div>}
                    </div>
                </div>
            ))}
        </div>
    );

    const renderEducation = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Education</div>
            {education.map((edu) => (
                <div key={edu.degree} className="border border-zinc-700 rounded-lg p-4">
                    <h3 className="text-blue-400 font-medium">{edu.degree}</h3>
                    <div className="text-zinc-300">{edu.institution}</div>
                    <div className="text-zinc-500 text-sm">{edu.year}</div>
                    {edu.grade && <div className="text-zinc-400 text-sm">{edu.grade}</div>}
                </div>
            ))}
        </div>
    );

    const renderContact = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Contact Information</div>
            <div className="grid gap-2">
                {contacts.map((contact) => (
                    <div key={contact.type} className="flex items-center justify-between">
                        <span className="text-zinc-400">{contact.type}:</span>
                        <span
                            className="text-blue-400 cursor-pointer hover:underline"
                            onClick={() => contact.url && window.open(contact.url, '_blank')}
                        >
                            {contact.value}
                        </span>
                    </div>
                ))}
            </div>
            <div className="text-zinc-500 text-sm text-center mt-4">
                💡 Click on any contact info to open it
            </div>
        </div>
    );

    const renderSocial = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Social Media & Links</div>
            <div className="grid gap-3">
                {contacts.filter(contact => contact.type !== 'Email').map((contact) => (
                    <motion.div
                        key={contact.type}
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center justify-between p-3 border border-zinc-700 rounded-lg hover:border-zinc-600 transition-colors cursor-pointer"
                        onClick={() => contact.url && window.open(contact.url, '_blank')}
                    >
                        <div className="flex items-center space-x-3">
                            <span className="text-2xl">
                                {contact.type === 'GitHub' ? '🐙' :
                                 contact.type === 'LinkedIn' ? '💼' :
                                 contact.type === 'Twitter' ? '🐦' : '🔗'}
                            </span>
                            <div>
                                <div className="text-blue-400 font-medium">{contact.type}</div>
                                <div className="text-zinc-400 text-sm">{contact.value}</div>
                            </div>
                        </div>
                        <span className="text-zinc-500">→</span>
                    </motion.div>
                ))}
            </div>
            <div className="text-zinc-500 text-sm text-center mt-4">
                💡 Click on any social link to visit my profile
            </div>
        </div>
    );

    const renderResume = () => (
        <div className="space-y-3">
            <div className="text-green-400 font-semibold">Resume/CV</div>
            <div className="text-zinc-200 mb-4">
                Download my resume to learn more about my experience and qualifications.
            </div>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2"
                onClick={() => {
                    const link = document.createElement('a');
                    link.href = 'https://liangleetw.github.io/LiangLee_CV.pdf';
                    link.download = `${personalInfo.name.replace(' ', '_')}_Resume.pdf`;
                    link.click();
                }}
            >
                <span>📄</span>
                <span>Download Resume</span>
            </motion.button>
        </div>
    );

    const renderHistory = () => (
        <div className="space-y-2">
            <div className="text-green-400 font-semibold">Command History</div>
            {commandHistory.length === 0 ? (
                <div className="text-zinc-500">No commands executed yet.</div>
            ) : (
                <div className="space-y-1">
                    {commandHistory.slice(-10).map((item, index) => (
                        <div key={item.id} className="flex items-center space-x-2 text-sm">
                            <span className="text-zinc-500 w-8">{commandHistory.length - 10 + index + 1}.</span>
                            <span className="text-zinc-300">{item.command}</span>
                            <span className="text-zinc-600 text-xs">
                                {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            const cmd = currentCommand.trim();
            if (cmd) {
                typedCommands.current.push(cmd);
                setCommandIndex(-1);
            }
            executeCommand(cmd);
            setCurrentCommand('');
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (typedCommands.current.length > 0) {
                const newIndex = commandIndex + 1;
                if (newIndex < typedCommands.current.length) {
                    setCommandIndex(newIndex);
                    setCurrentCommand(typedCommands.current[typedCommands.current.length - 1 - newIndex]);
                }
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (commandIndex > 0) {
                const newIndex = commandIndex - 1;
                setCommandIndex(newIndex);
                setCurrentCommand(typedCommands.current[typedCommands.current.length - 1 - newIndex]);
            } else if (commandIndex === 0) {
                setCommandIndex(-1);
                setCurrentCommand('');
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const current = currentCommand.trim().toLowerCase();
            if (!current || current.includes(' ')) return;

            const matches = visibleCommands.filter(command => command.startsWith(current));
            if (matches.length === 1) {
                setCurrentCommand(matches[0]);
            } else if (matches.length > 1) {
                const commonPrefix = matches.reduce((prefix, match) => {
                    let index = 0;
                    while (index < prefix.length && prefix[index] === match[index]) index++;
                    return prefix.slice(0, index);
                });
                if (commonPrefix.length > current.length) {
                    setCurrentCommand(commonPrefix);
                }
            }
        } else if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            setCurrentCommand('');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div className={`flex flex-col h-full ${className}`}>
            <div
                ref={terminalRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 select-text scrollbar-thin scrollbar-thumb-zinc-600 scrollbar-track-zinc-800"
                onClick={handleTerminalClick}
            >
                {/* Welcome Banner */}
                <AnimatePresence>
                    {commandHistory.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="text-center py-8"
                        >
                            {renderBanner()}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Command History */}
                <AnimatePresence>
                    {commandHistory.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-2"
                        >
                            {/* Command Prompt */}
                            <div className="flex items-center space-x-2">
                                <span className="text-green-400">{prompt}</span>
                                <span className="text-zinc-400">:</span>
                                <span className="text-blue-400">~$</span>
                                <span className="text-zinc-200 flex-1">{item.command}</span>
                            </div>
                            {/* Command Output */}
                            <div className="ml-4">
                                {item.output}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Command Input */}
            <form onSubmit={handleSubmit} className="border-t border-zinc-700 p-4">
                <div className="flex items-center space-x-2 select-none">
                    <span className="text-green-400">{prompt}</span>
                    <span className="text-zinc-400">:</span>
                    <span className="text-blue-400">~$</span>
                    <div className="flex-1 relative min-w-0">
                        <div className="pointer-events-none absolute inset-0 flex items-center overflow-hidden whitespace-pre text-zinc-200">
                            {currentCommand ? (
                                <>
                                    <span>{currentCommand}</span>
                                    <span className="ml-px inline-block h-5 w-2.5 animate-[terminal-cursor_600ms_steps(1,end)_infinite] bg-green-400 align-middle" />
                                </>
                            ) : (
                                <>
                                    <span className="mr-px inline-block h-5 w-2.5 animate-[terminal-cursor_600ms_steps(1,end)_infinite] bg-green-400 align-middle" />
                                    <span className="text-zinc-500">Type a command...</span>
                                </>
                            )}
                        </div>
                        <input
                            ref={inputRef}
                            type="text"
                            value={currentCommand}
                            onChange={(e) => setCurrentCommand(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="relative z-10 w-full bg-transparent border-none outline-none text-transparent caret-transparent selection:bg-green-400/30"
                            aria-label="Terminal command"
                            autoComplete="off"
                            spellCheck="false"
                        />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Terminal;
