# GitLab merge request templates

- **Repository:** `.gitlab/merge_request_templates/*.md` on the target
  project's default branch.
- **Inherited or configured:** Project default description, configured group
  template project, and instance template repository, when applicable. Template
  repositories are configured locations, not names to guess.

Check configured defaults even when a local template exists: a project-settings
default or group `Default.md` takes precedence over a project `Default.md`.
`Default.md` is case-insensitive. See
[GitLab's precedence rules](https://docs.gitlab.com/user/project/description_templates/#priority-of-default-description-templates).
