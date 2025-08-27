<script>
    import '../app.css';
    import MobileTemplate from './templates/MobileTemplate.svelte';
    import DesktopTemplate from './templates/DesktopTemplate.svelte';
    
    let { data } = $props();
</script>

<svelte:head>
    <title>{data.templateData.title}</title>
</svelte:head>

{#if data.deviceType === 'mobile'}
    <MobileTemplate {data} />
{:else}
    <DesktopTemplate {data} />
{/if}
