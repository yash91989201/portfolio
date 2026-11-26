import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@portfolio/ui/components/button";
import { FieldGroup } from "@portfolio/ui/components/field";
import { useAppForm } from "@portfolio/ui/components/form/hooks";
import { formOptions } from "@tanstack/react-form";
import type { Profile, SocialLink } from "@/content/homepage";
import { ContactFormSchema } from "@/lib/schemas/contact";
import type { ContactFormType } from "@/lib/types";

type ContactProps = {
	profile: Profile;
};

const contactFormOpts = formOptions({
	defaultValues: {
		email: "",
		message: "",
		name: "",
	} satisfies ContactFormType as ContactFormType,
});

const handleFromHref = (link: SocialLink): string => {
	try {
		const slug = new URL(link.href).pathname
			.split("/")
			.filter(Boolean)
			.join("/");
		return link.kind === "github" ? `@${slug}` : slug;
	} catch {
		return link.label;
	}
};

export function Contact({ profile }: ContactProps) {
	const socialLinks = profile.links.filter((link) => link.kind !== "email");

	const form = useAppForm({
		...contactFormOpts,
		validators: {
			onSubmit: ContactFormSchema,
		},
	});

	return (
		<section
			aria-labelledby="contact-heading"
			className="px-4 py-16 lg:px-8"
			id="contact"
		>
			<div className="mx-auto max-w-6xl">
				<div className="flex items-start justify-between">
					<p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
						<span className="text-primary">04</span> Get in touch
					</p>
					<div className="text-muted-foreground text-right font-mono text-xs">
						<p>~/contact</p>
						<p className="text-primary">
							<span aria-hidden="true">●</span> replies in &lt; 24h
						</p>
					</div>
				</div>

				<h2
					className="mt-2 font-mono text-3xl font-semibold tracking-tight sm:text-4xl"
					id="contact-heading"
				>
					Let&apos;s build something.
				</h2>

				<div className="border-border mt-6 border-t" />

				<div className="mt-8 grid gap-10 lg:grid-cols-2">
					<div className="space-y-6">
						<div className="space-y-5">
							<a
								className="group text-foreground hover:text-primary focus-visible:outline-ring inline-flex items-center gap-2 font-mono text-2xl font-semibold decoration-dotted transition-colors hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2"
								href={`mailto:${profile.email}`}
							>
								{profile.email}
								<ArrowRightIcon className="size-5" weight="light" />
							</a>
							<div className="border-border border-b border-dotted" />
						</div>

						<dl className="space-y-2 font-mono text-sm">
							<div className="flex gap-3">
								<dt className="text-muted-foreground w-20 shrink-0">
									location
								</dt>
								<dd className="text-foreground">{profile.location}</dd>
							</div>
							<div className="flex gap-3">
								<dt className="text-muted-foreground w-20 shrink-0">status</dt>
								<dd className="text-primary">{profile.statusNote}</dd>
							</div>
							<div className="flex gap-3">
								<dt className="text-muted-foreground w-20 shrink-0">stack</dt>
								<dd className="text-foreground">{profile.stackLine}</dd>
							</div>
							{socialLinks.map((link) => (
								<div className="flex gap-3" key={link.kind}>
									<dt className="text-muted-foreground w-20 shrink-0">
										{link.kind}
									</dt>
									<dd>
										<a
											aria-label={link.label}
											className="text-foreground hover:text-primary focus-visible:outline-ring transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
											href={link.href}
											rel="noopener noreferrer"
											target="_blank"
										>
											{handleFromHref(link)}
										</a>
									</dd>
								</div>
							))}
						</dl>

						{profile.scheduleUrl ? (
							<div className="space-y-3">
								<p className="text-muted-foreground font-mono text-xs">
									prefer a call?
								</p>
								<a
									className="border-border bg-input/30 text-foreground hover:bg-input/50 focus-visible:outline-ring inline-flex h-8 items-center justify-center gap-2 rounded-md border px-3 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
									href={profile.scheduleUrl}
									rel="noopener noreferrer"
									target="_blank"
								>
									<span className="text-muted-foreground">$</span>
									schedule a 30-min call
								</a>
							</div>
						) : null}
					</div>

					<div className="border-border bg-card rounded-lg border p-5">
						<form.AppForm>
							<form
								className="space-y-4"
								onSubmit={(e) => {
									e.preventDefault();
									form.handleSubmit();
								}}
							>
								<FieldGroup>
									<form.AppField name="name">
										{(field) => (
											<field.Input
												className="h-9 font-mono"
												disabled
												label={
													<>
														NAME <span className="text-primary">*</span>
													</>
												}
												labelClassName="font-mono tracking-widest"
											/>
										)}
									</form.AppField>

									<form.AppField name="email">
										{(field) => (
											<field.Input
												className="h-9 font-mono"
												disabled
												label={
													<>
														EMAIL <span className="text-primary">*</span>
													</>
												}
												labelClassName="font-mono tracking-widest"
												type="email"
											/>
										)}
									</form.AppField>

									<form.AppField name="message">
										{(field) => (
											<field.Textarea
												className="font-mono"
												disabled
												label={
													<>
														MESSAGE <span className="text-primary">*</span>
													</>
												}
												labelClassName="font-mono tracking-widest"
												placeholder="What are you building?"
												rows={5}
											/>
										)}
									</form.AppField>

									<div className="flex flex-wrap items-center justify-between gap-3 pt-2">
										<p className="text-muted-foreground font-mono text-xs">
											form offline ·{" "}
											<a
												className="text-primary hover:underline"
												href={`mailto:${profile.email}`}
											>
												email me instead
											</a>
										</p>
										<Button
											className="font-mono"
											disabled
											size="lg"
											type="button"
										>
											<ArrowRightIcon />
											send message
										</Button>
									</div>
								</FieldGroup>
							</form>
						</form.AppForm>
					</div>
				</div>
			</div>
		</section>
	);
}
