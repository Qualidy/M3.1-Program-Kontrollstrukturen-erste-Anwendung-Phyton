import html
import json
import os
import yaml

KAPITEL_ANZAHL = 9


def define_env(env):
    @env.macro
    def task(file=None, **parameter):
        params = dict()

        if file:
            file_path = os.path.join(env.project_dir, file)
            with open(file_path, 'r', encoding='utf-8') as file:
                params.update(yaml.safe_load(file))

        params.update(parameter)

        return create_task(**params)

    @env.macro
    def widget(file, key):
        """Interaktiver Baustein aus interactive/<file>.yaml (Schlüssel <key>)."""
        file_path = os.path.join(env.project_dir, 'interactive', f'{file}.yaml')
        with open(file_path, 'r', encoding='utf-8') as fh:
            data = yaml.safe_load(fh)
        if key not in data:
            raise KeyError(f'Widget "{key}" fehlt in {file_path}')
        return ix_div(data[key])

    @env.macro
    def lab(name, title=""):
        """Experimentier-Labor: parse | range | expr | loop"""
        return ix_div({"type": "lab", "lab": name, "title": title})

    @env.macro
    def praxis(kapitel):
        """Mehrstündiger Praxis-Teil aus tasks/praxis_<kapitel>.yaml: Einleitung + eine Karte pro Etappe."""
        file_path = os.path.join(env.project_dir, 'tasks', f'praxis_{kapitel}.yaml')
        with open(file_path, 'r', encoding='utf-8') as fh:
            data = yaml.safe_load(fh)
        parts = [f"**{data['titel']}** · {data['dauer']}", data['intro'].strip()]
        nummer = 0
        for etappe in data['etappen']:
            if etappe.get('bonus'):
                label = 'Bonus'
            else:
                nummer += 1
                label = f'Etappe {nummer}'
            title = f"{label} – {etappe['title']} · {etappe['dauer']}"
            parts.append(create_task(title=title, question=etappe['question'], tip=etappe.get('tip', ''),
                                     solution=etappe.get('solution', ''), difficulty=4))
        return '\n\n'.join(parts)

    @env.macro
    def fortschritt(nummer):
        steps = []
        for i in range(1, KAPITEL_ANZAHL + 1):
            cls = "step done" if i < nummer else "step active" if i == nummer else "step"
            steps.append(f'<div class="{cls}"></div>')
        return '<div class="kurs-progress">' + ''.join(steps) + '</div>'

    @env.macro
    def youtube_video(inner_url, title='Video'):
        return youtube_video_admonition(inner_url, title)

    @env.macro
    def link(text="", url="", new_tab=True, icon=":fontawesome-solid-external-link:"):
        result = f'[{icon} {text}]({url})'
        if new_tab:
            result +='{ target=_blank rel="noopener noreferrer" }'
        return result


def youtube_video_admonition(inner_url, title='Video'):
    return f'''??? video "{title}"

    <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
        <iframe src="{inner_url}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe>
    </div>'''


def create_task(title="Aufgabe",
                question="⚠QUESTION_TEXT_MISSING⚠",
                solution="",
                tip="",
                difficulty=0,
                difficulty_icon='🌶',
                collapsed=True,
                solution_video=None,
                question_video=None):

    difficulty_labels = {1: "Grundlagen", 2: "Fortgeschritten", 3: "Experte", 4: "Praxis"}
    difficulty_label = difficulty_labels.get(difficulty, "")
    level_badge = (
        f'<span class="task-level task-level--{difficulty}">{difficulty_label}</span> '
        if difficulty else ""
    )

    collapsed_symbol = "" if collapsed else "+"

    result = f'???{collapsed_symbol} question "{level_badge}{title}"\n'

    if question_video:
        result += add_tabs(youtube_video_admonition(question_video))

    result += add_tabs(question)

    if tip:
        result += add_tabs('??? info "Tipp"\n') + add_tabs(tip, 2)
    if solution:
        result += add_tabs('??? success "Lösung"\n')
        if solution_video:
            result += add_tabs(youtube_video_admonition(solution_video, "Lösungsvideo"), 2)
        result += add_tabs(solution, 2)

    return result


def add_tabs(text, tabs=1):
    return ('\n' + text).replace('\n', '\n' + '\t' * tabs)


def ix_div(data):
    payload = html.escape(json.dumps(data, ensure_ascii=False), quote=True)
    return f'<div class="ix" data-ix="{payload}"><noscript>Dieser Baustein benötigt JavaScript.</noscript></div>'
