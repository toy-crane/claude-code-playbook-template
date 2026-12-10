# 프로젝트 스킬 설치 방식

## Decisions

- `.claude/skills/<name>`과 `.agents/skills/<name>`은 symlink가 아니라 내용이 같은 실제 디렉터리로 둡니다.
- 새 스킬은 `skills add ... --copy`로 설치하고, `skills-lock.json`의 각 항목에 `installMode: copy`를 유지합니다.

## Boundaries

- 저장소에 커밋되는 프로젝트 스킬에만 적용합니다. 사용자 홈(`~/.claude/skills` 등)에 설치하는 전역 스킬은 이 결정과 무관합니다.
- `skills update`와 `skills install`은 써도 됩니다. lock의 `installMode: copy`를 읽어 복사로 다시 설치합니다.

## Why

이 템플릿은 수강생이 각자 clone해서 씁니다. Git for Windows는 기본값이 `core.symlinks=false`라서 symlink를 대상 경로 한 줄짜리 텍스트 파일로 checkout합니다. 그러면 `.claude/skills/<name>`이 디렉터리가 아닌 파일이 되고, Claude Code가 `SKILL.md`를 찾지 못해 스킬이 조용히 빠집니다. 오류 메시지가 없어서 수강생이 원인을 찾기 어렵습니다.

복사본은 OS와 Git 설정에 상관없이 그대로 동작합니다. 대신 스킬 파일이 두 벌 커밋되지만, 설치와 갱신을 skills CLI가 맡으므로 두 벌을 손으로 맞출 일은 없습니다.

## Reconsider when

- Git for Windows의 기본 설정이 symlink를 실제 링크로 checkout하도록 바뀌면 다시 봅니다.
- Claude Code와 Codex가 같은 스킬 디렉터리 하나를 함께 읽게 되면 복사 자체가 필요 없어집니다.

## Still-rejected alternatives

- symlink 설치(skills CLI 기본값) — macOS와 Linux에서는 동작하지만 Windows 기본 설정에서 스킬이 로드되지 않습니다. 위 재검토 조건이 충족되면 다시 고려합니다.
- symlink를 유지하고 Windows 사용자에게 개발자 모드와 `core.symlinks=true`를 안내하는 방식 — 수강생마다 설정이 필요하고, 설정 전에 clone한 저장소는 다시 checkout해야 합니다. 강의 시작 단계의 부담이 커집니다.

## Evidence worth preserving

- skills CLI 1.10.1 기준: 설치 대상 디렉터리가 둘 이상이면 기본이 symlink이고, `-y`를 주면 묻지 않고 symlink로 설치합니다. `--copy`로 설치하면 lock에 `installMode: copy`가 기록되고, `update`와 `install`은 이 값을 따라 복사로 설치합니다.
